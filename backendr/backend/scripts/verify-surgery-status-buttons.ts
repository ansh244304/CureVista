import assert from "assert";
import { prisma } from "../src/config/Prisma";

const BASE = "http://localhost:5000/api";
const stamp = Date.now();
const email = `surgery-buttons-${stamp}@example.com`;
const password = "TestPassword123!";

type Json = Record<string, unknown>;

type HttpResult = {
  status: number;
  body: Json;
  cookie: string;
};

const request = async (
  method: string,
  path: string,
  body?: Json,
  cookie?: string
): Promise<HttpResult> => {
  const response = await fetch(`${BASE}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      Origin: "http://localhost:5173",
      ...(cookie ? { Cookie: cookie } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });

  const text = await response.text();
  let parsed: Json = {};
  try {
    parsed = text ? (JSON.parse(text) as Json) : {};
  } catch {
    parsed = { raw: text };
  }

  const setCookies = response.headers.getSetCookie();
  const cookieHeader = setCookies
    .map((value) => value.split(";")[0])
    .join("; ");

  return {
    status: response.status,
    body: parsed,
    cookie: cookieHeader || cookie || "",
  };
};

const main = async () => {
  let userId: string | undefined;
  let hospitalId: string | undefined;
  let surgeryId: string | undefined;
  let bookingAId: string | undefined;
  let bookingBId: string | undefined;

  try {
    const signup = await request("POST", "/auth/sign-up/email", {
      email,
      password,
      name: "Surgery Buttons Test Admin",
    });
    assert.strictEqual(signup.status, 200, `signup failed: ${JSON.stringify(signup.body)}`);

    const user = await prisma.user.findUniqueOrThrow({ where: { email } });
    userId = user.id;

    await prisma.user.update({
      where: { id: user.id },
      data: { role: "HOSPITAL_ADMIN" },
    });

    const signin = await request("POST", "/auth/sign-in/email", {
      email,
      password,
    });
    assert.strictEqual(signin.status, 200, `signin failed: ${JSON.stringify(signin.body)}`);
    assert.ok(signin.cookie, "signin did not return a session cookie");
    const cookie = signin.cookie;

    const hospital = await prisma.hospital.create({
      data: {
        name: `Buttons Test Hospital ${stamp}`,
        city: "Test City",
        address: "Test Address",
        latitude: 1,
        longitude: 1,
        adminId: user.id,
      },
    });
    hospitalId = hospital.id;

    const surgery = await prisma.surgery.create({
      data: {
        name: `Buttons Test Surgery ${stamp}`,
        category: "Test",
      },
    });
    surgeryId = surgery.id;

    await prisma.hospitalSurgery.create({
      data: { surgeryId: surgery.id, hospitalId: hospital.id, price: 1000 },
    });

    const bookingA = await prisma.surgeryBooking.create({
      data: {
        orderId: `order-buttons-a-${stamp}`,
        amount: 1000,
        status: "PENDING",
        date: new Date(Date.now() + 86400000),
        userId: user.id,
        surgeryId: surgery.id,
        hospitalId: hospital.id,
      },
    });
    bookingAId = bookingA.id;

    const bookingB = await prisma.surgeryBooking.create({
      data: {
        orderId: `order-buttons-b-${stamp}`,
        amount: 1000,
        status: "PENDING",
        date: new Date(Date.now() + 86400000),
        userId: user.id,
        surgeryId: surgery.id,
        hospitalId: hospital.id,
      },
    });
    bookingBId = bookingB.id;

    const list = await request("GET", "/surgeries/bookings/hospital", undefined, cookie);
    assert.strictEqual(list.status, 200, `list failed: ${JSON.stringify(list.body)}`);
    const listed = (list.body.bookings as Array<{ id: string }>) ?? [];
    assert.ok(listed.some((b) => b.id === bookingA.id), "created booking missing from list");

    const confirm = await request(
      "PATCH",
      `/surgeries/bookings/${bookingA.id}/status`,
      { status: "CONFIRMED" },
      cookie
    );
    assert.strictEqual(confirm.status, 200, `confirm failed: ${JSON.stringify(confirm.body)}`);
    assert.strictEqual(
      (confirm.body.booking as { status?: string } | undefined)?.status,
      "CONFIRMED",
      "confirm response did not return CONFIRMED"
    );

    const complete = await request(
      "PATCH",
      `/surgeries/bookings/${bookingA.id}/status`,
      { status: "COMPLETED" },
      cookie
    );
    assert.strictEqual(complete.status, 200, `complete failed: ${JSON.stringify(complete.body)}`);

    const cancel = await request(
      "PATCH",
      `/surgeries/bookings/${bookingB.id}/status`,
      { status: "CANCELLED" },
      cookie
    );
    assert.strictEqual(cancel.status, 200, `cancel failed: ${JSON.stringify(cancel.body)}`);

    const [savedA, savedB] = await Promise.all([
      prisma.surgeryBooking.findUniqueOrThrow({ where: { id: bookingA.id } }),
      prisma.surgeryBooking.findUniqueOrThrow({ where: { id: bookingB.id } }),
    ]);

    assert.strictEqual(savedA.status, "COMPLETED");
    assert.strictEqual(savedB.status, "CANCELLED");

    console.log("PASS GET hospital surgery bookings");
    console.log("PASS PATCH status CONFIRMED");
    console.log("PASS PATCH status COMPLETED");
    console.log("PASS PATCH status CANCELLED");
    console.log("Result: 4 passed, 0 failed");
  } finally {
    if (bookingAId || bookingBId) {
      await prisma.surgeryBooking.deleteMany({
        where: { id: { in: [bookingAId, bookingBId].filter(Boolean) as string[] } },
      });
    }
    if (surgeryId && hospitalId) {
      await prisma.hospitalSurgery.deleteMany({
        where: { surgeryId, hospitalId },
      });
    }
    if (surgeryId) {
      await prisma.surgery.deleteMany({ where: { id: surgeryId } });
    }
    if (hospitalId) {
      await prisma.hospital.deleteMany({ where: { id: hospitalId } });
    }
    if (userId) {
      await prisma.user.deleteMany({ where: { id: userId } });
    }
  }
};

main()
  .catch((error) => {
    console.error("FAIL", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
