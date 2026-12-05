import assert from "node:assert/strict";

import { prisma } from "../src/config/Prisma";
import {
  assignHospitalAdminService,
  getAssignedHospitalIdService,
  removeHospitalAdminService,
} from "../src/services/hospital.services";
import { authorize } from "../src/middlewares/role.middlewares";

const suffix = Date.now().toString(36);
const userIds: string[] = [];
const hospitalIds: string[] = [];

let passed = 0;
let failed = 0;

async function expectFailure(
  label: string,
  fn: () => Promise<unknown>,
  statusCode: number,
) {
  try {
    await fn();
    failed += 1;
    console.error(`FAIL ${label}: expected HTTP ${statusCode}, but it succeeded`);
  } catch (error: any) {
    if (error?.statusCode === statusCode) {
      passed += 1;
      console.log(`PASS ${label} (HTTP ${statusCode})`);
    } else {
      failed += 1;
      console.error(
        `FAIL ${label}: expected HTTP ${statusCode}, got ${error?.statusCode} (${error?.message})`,
      );
    }
  }
}

async function expectSuccess(label: string, fn: () => Promise<unknown>) {
  try {
    await fn();
    passed += 1;
    console.log(`PASS ${label}`);
  } catch (error: any) {
    failed += 1;
    console.error(`FAIL ${label}: ${error?.message}`);
  }
}

function mockResponse() {
  const res: any = {
    statusCode: 200,
    body: undefined,
  };

  res.status = (code: number) => {
    res.statusCode = code;
    return res;
  };

  res.json = (body: unknown) => {
    res.body = body;
    return res;
  };

  return res;
}

function runAuthorize(role?: string) {
  const req: any = role
    ? { user: { id: "u1", name: "Test", email: "test@example.com", role } }
    : {};

  const res = mockResponse();
  let nextCalled = false;

  authorize("ADMIN")(req, res, () => {
    nextCalled = true;
  });

  return { statusCode: res.statusCode, nextCalled };
}

async function main() {
  console.log("Creating isolated test data...");

  const [patient, doctor, adminA, adminB] = await Promise.all([
    prisma.user.create({
      data: {
        name: "Test Patient",
        email: `patient-${suffix}@example.com`,
        role: "PATIENT",
      },
    }),
    prisma.user.create({
      data: {
        name: "Test Doctor",
        email: `doctor-${suffix}@example.com`,
        role: "DOCTOR",
      },
    }),
    prisma.user.create({
      data: {
        name: "Admin A",
        email: `admin-a-${suffix}@example.com`,
        role: "HOSPITAL_ADMIN",
      },
    }),
    prisma.user.create({
      data: {
        name: "Admin B",
        email: `admin-b-${suffix}@example.com`,
        role: "HOSPITAL_ADMIN",
      },
    }),
  ]);

  userIds.push(patient.id, doctor.id, adminA.id, adminB.id);

  const [hospitalA, hospitalB, hospitalC] = await Promise.all([
    prisma.hospital.create({
      data: {
        name: `Test Hospital A ${suffix}`,
        city: "Test City",
        address: "Test Address A",
        latitude: 0,
        longitude: 0,
      },
    }),
    prisma.hospital.create({
      data: {
        name: `Test Hospital B ${suffix}`,
        city: "Test City",
        address: "Test Address B",
        latitude: 0,
        longitude: 0,
      },
    }),
    prisma.hospital.create({
      data: {
        name: `Test Hospital C ${suffix}`,
        city: "Test City",
        address: "Test Address C",
        latitude: 0,
        longitude: 0,
      },
    }),
  ]);

  hospitalIds.push(hospitalA.id, hospitalB.id, hospitalC.id);

  console.log("\n--- Assignment rules ---");

  await expectSuccess("Assign Admin A to Hospital A", () =>
    assignHospitalAdminService(hospitalA.id, adminA.id),
  );

  await expectFailure(
    "Assign Admin A to Hospital B while already assigned to A",
    () => assignHospitalAdminService(hospitalB.id, adminA.id),
    409,
  );

  await expectFailure(
    "Assign Admin B to Hospital A while A is assigned (without replace)",
    () => assignHospitalAdminService(hospitalA.id, adminB.id),
    409,
  );

  await expectSuccess(
    "Explicitly replace Admin A with Admin B on Hospital A",
    () =>
      assignHospitalAdminService(hospitalA.id, adminB.id, {
        replace: true,
      }),
  );

  await expectSuccess("Remove Admin B from Hospital A", () =>
    removeHospitalAdminService(hospitalA.id),
  );

  await expectSuccess("Assign Admin A to Hospital A after removal", () =>
    assignHospitalAdminService(hospitalA.id, adminA.id),
  );

  await expectFailure(
    "Assign a PATIENT as hospital admin",
    () => assignHospitalAdminService(hospitalB.id, patient.id),
    400,
  );

  await expectFailure(
    "Assign a DOCTOR as hospital admin",
    () => assignHospitalAdminService(hospitalB.id, doctor.id),
    400,
  );

  await expectFailure(
    "Remove an admin from a hospital with no admin",
    () => removeHospitalAdminService(hospitalC.id),
    409,
  );

  await expectSuccess("Assign Admin B to Hospital B", () =>
    assignHospitalAdminService(hospitalB.id, adminB.id),
  );

  await expectFailure(
    "Assign Admin B to Hospital C while managing Hospital B",
    () => assignHospitalAdminService(hospitalC.id, adminB.id),
    409,
  );

  console.log("\n--- Database uniqueness ---");

  await expectFailure(
    "Database rejects assigning Admin A to a second hospital",
    async () => {
      try {
        await prisma.hospital.update({
          where: { id: hospitalB.id },
          data: { adminId: adminA.id },
        });
        throw new Error("Database constraint was not enforced");
      } catch (error: any) {
        if (error?.code === "P2002") {
          const conflict = new Error("unique constraint") as any;
          conflict.statusCode = 409;
          throw conflict;
        }
        throw error;
      }
    },
    409,
  );

  console.log("\n--- Hospital-scoped access ---");

  const resolvedA = await getAssignedHospitalIdService(adminA.id);
  assert.equal(resolvedA, hospitalA.id);
  passed += 1;
  console.log("PASS Assigned admin resolves only their own hospital");

  await expectFailure(
    "Unassigned hospital admin gets no hospital access",
    () => getAssignedHospitalIdService(patient.id),
    404,
  );

  console.log("\n--- Route authorization (assignment APIs) ---");

  const noSession = runAuthorize();
  assert.equal(noSession.statusCode, 401);
  passed += 1;
  console.log("PASS Unauthenticated request -> 401");

  const patientAccess = runAuthorize("PATIENT");
  assert.equal(patientAccess.statusCode, 403);
  assert.equal(patientAccess.nextCalled, false);
  passed += 1;
  console.log("PASS PATIENT cannot access assignment APIs -> 403");

  const hospitalAdminAccess = runAuthorize("HOSPITAL_ADMIN");
  assert.equal(hospitalAdminAccess.statusCode, 403);
  assert.equal(hospitalAdminAccess.nextCalled, false);
  passed += 1;
  console.log("PASS HOSPITAL_ADMIN cannot access assignment APIs -> 403");

  const adminAccess = runAuthorize("ADMIN");
  assert.equal(adminAccess.nextCalled, true);
  passed += 1;
  console.log("PASS ADMIN can access assignment APIs");

  console.log(`\nResult: ${passed} passed, ${failed} failed`);
}

main()
  .catch((error) => {
    failed += 1;
    console.error("Unexpected error:", error);
  })
  .finally(async () => {
    console.log("\nCleaning up test data...");

    try {
      await prisma.hospital.updateMany({
        where: { id: { in: hospitalIds } },
        data: { adminId: null },
      });
      await prisma.hospital.deleteMany({
        where: { id: { in: hospitalIds } },
      });
      await prisma.user.deleteMany({
        where: { id: { in: userIds } },
      });
      console.log("Cleanup complete.");
    } catch (error) {
      console.error("Cleanup failed:", error);
    }

    await prisma.$disconnect();
    process.exitCode = failed > 0 ? 1 : 0;
  });
