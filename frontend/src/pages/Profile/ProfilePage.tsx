// src/pages/Profile/ProfilePage.tsx

import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  User,
  HeartPulse,
  ShieldCheck,
  Phone,
  Camera,
  Save,
  Upload,
  LockKeyhole,
} from "lucide-react";

import {
  getProfile,
  updateProfile,
} from "../../api/profileapi";

import {
  uploadAvatar,
} from "../../api/uploadApi";

import { changePassword } from "../../api/authApi";
// ==========================================
// TYPES
// ==========================================

interface UserData {
  id: string;
  name: string;
  email: string;
  phone?: string;
  image?: string;
  role: string;
}

interface PatientData {
  age?: number;
  gender?: string;
  bloodGroup?: string;

  height?: number;
  weight?: number;

  address?: string;

  allergies?: string;
  medicalHistory?: string;
  currentMedicines?: string;
  previousSurgeries?: string;

  emergencyName?: string;
  emergencyPhone?: string;
  emergencyRelation?: string;
}


// ==========================================
// COMPONENT
// ==========================================

export default function ProfilePage() {

  // ========================================
  // STATE
  // ========================================

  const [user, setUser] =
    useState<UserData | null>(null);

  const [patient, setPatient] =
    useState<PatientData>({});

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [uploadingImage, setUploadingImage] =
    useState(false);

const [currentPassword, setCurrentPassword] = useState("");
const [newPassword, setNewPassword] = useState("");
const [confirmPassword, setConfirmPassword] = useState("");
const [changingPassword, setChangingPassword] = useState(false);
  // ========================================
  // FILE INPUT REF
  // ========================================

  const fileInputRef =
    useRef<HTMLInputElement>(null);


  // ========================================
  // LOAD PROFILE
  // ========================================

  useEffect(() => {

    const loadProfile = async () => {

      try {

        const response =
          await getProfile();

        console.log(
          "PROFILE RESPONSE:",
          response
        );


        setUser(
          response.profile
        );


        setPatient(
          response.profile.patient || {}
        );


      } catch (error) {

        console.error(
          "Profile error:",
          error
        );

      } finally {

        setLoading(false);

      }

    };


    void loadProfile();

  }, []);
///// UPDATE PASSWORD 
const handleChangePassword = async () => {
  if (!currentPassword || !newPassword || !confirmPassword) {
    alert("Fill all fields");
    return;
  }

  if (newPassword !== confirmPassword) {
    alert("Passwords do not match");
    return;
  }

  if (newPassword.length < 8) {
    alert("Password must be at least 8 characters");
    return;
  }

  try {
    setChangingPassword(true);

    await changePassword({
      currentPassword,
      newPassword,
    });

    alert("Password changed successfully");

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");

  } catch (error: any) {
    console.error(error);

    alert(
      error?.response?.data?.message ||
      "Failed to change password"
    );
  } finally {
    setChangingPassword(false);
  }
};

  // ========================================
  // UPDATE USER FIELD
  // ========================================

  const updateUserField = (
    field: keyof UserData,
    value: string
  ) => {

    setUser(
      previous =>
        previous
          ? {
              ...previous,
              [field]: value,
            }
          : previous
    );

  };


  // ========================================
  // UPDATE PATIENT FIELD
  // ========================================

  const updatePatientField = (
    field: keyof PatientData,
    value: string | number
  ) => {

    setPatient(
      previous => ({
        ...previous,
        [field]: value,
      })
    );

  };


  // ========================================
  // OPEN FILE PICKER
  // ========================================

  const handleOpenFilePicker = () => {

    if (uploadingImage) {
      return;
    }

    fileInputRef.current?.click();

  };


  // ========================================
  // IMAGE UPLOAD
  // ========================================

  const handleImageChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {

    const file =
      event.target.files?.[0];


    if (!file) {
      return;
    }


    // --------------------------------------
    // IMAGE TYPE CHECK
    // --------------------------------------

    if (!file.type.startsWith("image/")) {

      alert(
        "Please select a valid image."
      );

      return;

    }


    // --------------------------------------
    // IMAGE SIZE CHECK
    // --------------------------------------

    if (
      file.size >
      5 * 1024 * 1024
    ) {

      alert(
        "Image must be smaller than 5MB."
      );

      return;

    }


    try {

      setUploadingImage(true);


      console.log(
        "Uploading image:",
        file.name
      );


      // ------------------------------------
      // UPLOAD
      // ------------------------------------

      const response =
        await uploadAvatar(file);


      console.log(
        "UPLOAD RESPONSE:",
        response
      );


      // ------------------------------------
      // GET IMAGE URL
      // ------------------------------------

      const imageUrl =
        response?.image ||
        response?.user?.image ||
        response?.url ||
        response?.imageUrl;


      if (!imageUrl) {

        throw new Error(
          "Server did not return image URL"
        );

      }


      // ------------------------------------
      // UPDATE USER STATE
      // ------------------------------------

      setUser(
        previous =>
          previous
            ? {
                ...previous,
                image: imageUrl,
              }
            : previous
      );


      alert(
        "Profile picture updated successfully!"
      );


    } catch (error) {

      console.error(
        "Avatar upload failed:",
        error
      );


      alert(
        "Failed to upload profile picture."
      );

    } finally {

      setUploadingImage(false);


      // Allow selecting same image again

      if (fileInputRef.current) {

        fileInputRef.current.value = "";

      }

    }

  };


  // ========================================
  // SAVE PROFILE
  // ========================================

  const handleSave = async () => {

    if (!user) {
      return;
    }


    try {

      setSaving(true);


      await updateProfile({

        // ----------------------------------
        // USER
        // ----------------------------------

        name:
          user.name,

        phone:
          user.phone,

        image:
          user.image,


        // ----------------------------------
        // PATIENT
        // ----------------------------------

        age:
          patient.age
            ? Number(patient.age)
            : undefined,

        gender:
          patient.gender,

        bloodGroup:
          patient.bloodGroup,


        height:
          patient.height
            ? Number(patient.height)
            : undefined,

        weight:
          patient.weight
            ? Number(patient.weight)
            : undefined,


        address:
          patient.address,


        allergies:
          patient.allergies,

        medicalHistory:
          patient.medicalHistory,

        currentMedicines:
          patient.currentMedicines,

        previousSurgeries:
          patient.previousSurgeries,


        emergencyName:
          patient.emergencyName,

        emergencyPhone:
          patient.emergencyPhone,

        emergencyRelation:
          patient.emergencyRelation,

      });


      alert(
        "Profile updated successfully!"
      );


    } catch (error) {

      console.error(
        "Profile update error:",
        error
      );


      alert(
        "Failed to update profile."
      );


    } finally {

      setSaving(false);

    }

  };


  // ========================================
  // LOADING
  // ========================================

  if (loading) {

    return (

      <div className="flex min-h-screen items-center justify-center bg-slate-50">

        <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-teal-600" />

      </div>

    );

  }


  // ========================================
  // USER NOT FOUND
  // ========================================

  if (!user) {

    return (

      <div className="flex min-h-screen items-center justify-center bg-slate-50">

        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">

          <User className="mx-auto h-10 w-10 text-slate-300" />

          <p className="mt-4 text-slate-500">

            Unable to load profile.

          </p>

        </div>

      </div>

    );

  }


  // ========================================
  // PAGE
  // ========================================

  return (

    <main className="min-h-screen bg-slate-50">


      {/* ================================== */}
      {/* HEADER */}
      {/* ================================== */}

      <section className="border-b bg-white">

        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">

          <p className="text-sm font-semibold uppercase tracking-wider text-teal-600">

            CureVista

          </p>


          <h1 className="mt-2 text-3xl font-bold text-[#0B2942]">

            My Profile

          </h1>


          <p className="mt-2 text-slate-500">

            Manage your personal and health information.

          </p>

        </div>

      </section>


      {/* ================================== */}
      {/* CONTENT */}
      {/* ================================== */}

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">

        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">


          {/* ================================= */}
          {/* PROFILE CARD */}
          {/* ================================= */}

          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">


            {/* PROFILE IMAGE */}

            <div className="flex flex-col items-center">

              <div className="relative">


                {/* IMAGE */}

                {user.image ? (

                  <img
                    src={user.image}
                    alt={user.name}
                    className="h-28 w-28 rounded-full object-cover ring-4 ring-teal-50"
                  />

                ) : (

                  <div className="flex h-28 w-28 items-center justify-center rounded-full bg-teal-50">

                    <User className="h-12 w-12 text-teal-600" />

                  </div>

                )}


                {/* CAMERA BUTTON */}

                <button
                  type="button"
                  onClick={
                    handleOpenFilePicker
                  }
                  disabled={uploadingImage}
                  title="Change profile picture"
                  className="absolute bottom-0 right-0 flex h-9 w-9 items-center justify-center rounded-full bg-teal-600 text-white shadow-md transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-60"
                >

                  {uploadingImage ? (

                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />

                  ) : (

                    <Camera className="h-4 w-4" />

                  )}

                </button>


                {/* HIDDEN FILE INPUT */}

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={
                    handleImageChange
                  }
                  className="hidden"
                />

              </div>


              {/* NAME */}

              <h2 className="mt-4 text-lg font-bold text-[#0B2942]">

                {user.name}

              </h2>


              {/* EMAIL */}

              <p className="mt-1 text-sm text-slate-500">

                {user.email}

              </p>


              {/* ROLE */}

              <span className="mt-3 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold uppercase text-teal-700">

                {user.role}

              </span>


              {/* UPLOAD TEXT */}

              <button
                type="button"
                onClick={
                  handleOpenFilePicker
                }
                disabled={uploadingImage}
                className="mt-4 flex items-center gap-2 text-sm font-medium text-teal-600 hover:text-teal-700 disabled:opacity-50"
              >

                <Upload className="h-4 w-4" />

                {uploadingImage
                  ? "Uploading..."
                  : "Change profile picture"}

              </button>

            </div>


            {/* HEALTH PROFILE */}

            <div className="mt-6 border-t pt-5">

              <div className="flex items-center gap-3 text-sm text-slate-500">

                <HeartPulse className="h-5 w-5 text-teal-600" />

                <span>

                  Health Profile

                </span>

              </div>

            </div>


          </aside>


          {/* ================================= */}
          {/* RIGHT SIDE */}
          {/* ================================= */}

          <div className="space-y-6">


            {/* ================================= */}
            {/* PERSONAL INFORMATION */}
            {/* ================================= */}

            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">


              <div className="mb-6">

                <h2 className="flex items-center gap-2 text-xl font-bold text-[#0B2942]">

                  <User className="h-5 w-5 text-teal-600" />

                  Personal Information

                </h2>


                <p className="mt-1 text-sm text-slate-500">

                  Keep your contact information up to date.

                </p>

              </div>


              <div className="grid gap-5 md:grid-cols-2">


                {/* NAME */}

                <div>

                  <label className="mb-2 block text-sm font-medium text-slate-700">

                    Full Name

                  </label>


                  <input
                    value={user.name}
                    onChange={e =>
                      updateUserField(
                        "name",
                        e.target.value
                      )
                    }
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                  />

                </div>


                {/* EMAIL */}

                <div>

                  <label className="mb-2 block text-sm font-medium text-slate-700">

                    Email

                  </label>


                  <input
                    value={user.email}
                    disabled
                    className="w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-500"
                  />

                </div>


                {/* PHONE */}

                <div>

                  <label className="mb-2 block text-sm font-medium text-slate-700">

                    Phone

                  </label>


                  <input
                    value={
                      user.phone || ""
                    }
                    onChange={e =>
                      updateUserField(
                        "phone",
                        e.target.value
                      )
                    }
                    placeholder="9876543210"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                  />

                </div>


                {/* ADDRESS */}

                <div>

                  <label className="mb-2 block text-sm font-medium text-slate-700">

                    Address

                  </label>


                  <input
                    value={
                      patient.address || ""
                    }
                    onChange={e =>
                      updatePatientField(
                        "address",
                        e.target.value
                      )
                    }
                    placeholder="Your address"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                  />

                </div>

              </div>

            </section>


            {/* ================================= */}
            {/* HEALTH INFORMATION */}
            {/* ================================= */}

            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">


              <div className="mb-6">

                <h2 className="flex items-center gap-2 text-xl font-bold text-[#0B2942]">

                  <HeartPulse className="h-5 w-5 text-teal-600" />

                  Health Information

                </h2>


                <p className="mt-1 text-sm text-slate-500">

                  This information helps healthcare providers understand your basic health profile.

                </p>

              </div>


              <div className="grid gap-5 md:grid-cols-2">


                {/* AGE */}

                <div>

                  <label className="mb-2 block text-sm font-medium text-slate-700">

                    Age

                  </label>


                  <input
                    type="number"
                    value={
                      patient.age ?? ""
                    }
                    onChange={e =>
                      updatePatientField(
                        "age",
                        e.target.value
                          ? Number(e.target.value)
                          : ""
                      )
                    }
                    placeholder="21"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                  />

                </div>


                {/* GENDER */}

                <div>

                  <label className="mb-2 block text-sm font-medium text-slate-700">

                    Gender

                  </label>


                  <select
                    value={
                      patient.gender || ""
                    }
                    onChange={e =>
                      updatePatientField(
                        "gender",
                        e.target.value
                      )
                    }
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                  >

                    <option value="">
                      Select gender
                    </option>

                    <option value="Male">
                      Male
                    </option>

                    <option value="Female">
                      Female
                    </option>

                    <option value="Other">
                      Other
                    </option>

                  </select>

                </div>


                {/* BLOOD GROUP */}

                <div>

                  <label className="mb-2 block text-sm font-medium text-slate-700">

                    Blood Group

                  </label>


                  <select
                    value={
                      patient.bloodGroup || ""
                    }
                    onChange={e =>
                      updatePatientField(
                        "bloodGroup",
                        e.target.value
                      )
                    }
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                  >

                    <option value="">
                      Select blood group
                    </option>

                    <option value="A+">
                      A+
                    </option>

                    <option value="A-">
                      A-
                    </option>

                    <option value="B+">
                      B+
                    </option>

                    <option value="B-">
                      B-
                    </option>

                    <option value="AB+">
                      AB+
                    </option>

                    <option value="AB-">
                      AB-
                    </option>

                    <option value="O+">
                      O+
                    </option>

                    <option value="O-">
                      O-
                    </option>

                  </select>

                </div>


                {/* HEIGHT */}

                <div>

                  <label className="mb-2 block text-sm font-medium text-slate-700">

                    Height (cm)

                  </label>


                  <input
                    type="number"
                    value={
                      patient.height ?? ""
                    }
                    onChange={e =>
                      updatePatientField(
                        "height",
                        e.target.value
                          ? Number(e.target.value)
                          : ""
                      )
                    }
                    placeholder="175"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                  />

                </div>


                {/* WEIGHT */}

                <div>

                  <label className="mb-2 block text-sm font-medium text-slate-700">

                    Weight (kg)

                  </label>


                  <input
                    type="number"
                    value={
                      patient.weight ?? ""
                    }
                    onChange={e =>
                      updatePatientField(
                        "weight",
                        e.target.value
                          ? Number(e.target.value)
                          : ""
                      )
                    }
                    placeholder="70"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                  />

                </div>

              </div>


              {/* ALLERGIES */}

              <div className="mt-5">

                <label className="mb-2 block text-sm font-medium text-slate-700">

                  Allergies

                </label>


                <textarea
                  value={
                    patient.allergies || ""
                  }
                  onChange={e =>
                    updatePatientField(
                      "allergies",
                      e.target.value
                    )
                  }
                  rows={3}
                  placeholder="Example: Penicillin, dust, peanuts..."
                  className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                />

              </div>


              {/* MEDICAL HISTORY */}

              <div className="mt-5">

                <label className="mb-2 block text-sm font-medium text-slate-700">

                  Medical History

                </label>


                <textarea
                  value={
                    patient.medicalHistory || ""
                  }
                  onChange={e =>
                    updatePatientField(
                      "medicalHistory",
                      e.target.value
                    )
                  }
                  rows={3}
                  placeholder="Previous medical conditions..."
                  className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                />

              </div>


              {/* CURRENT MEDICINES */}

              <div className="mt-5">

                <label className="mb-2 block text-sm font-medium text-slate-700">

                  Current Medicines

                </label>


                <textarea
                  value={
                    patient.currentMedicines || ""
                  }
                  onChange={e =>
                    updatePatientField(
                      "currentMedicines",
                      e.target.value
                    )
                  }
                  rows={3}
                  placeholder="List your current medicines..."
                  className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                />

              </div>


              {/* PREVIOUS SURGERIES */}

              <div className="mt-5">

                <label className="mb-2 block text-sm font-medium text-slate-700">

                  Previous Surgeries

                </label>


                <textarea
                  value={
                    patient.previousSurgeries || ""
                  }
                  onChange={e =>
                    updatePatientField(
                      "previousSurgeries",
                      e.target.value
                    )
                  }
                  rows={3}
                  placeholder="Mention any previous surgeries..."
                  className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                />

              </div>

            </section>


            {/* ================================= */}
            {/* EMERGENCY CONTACT */}
            {/* ================================= */}

            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">


              <div className="mb-6">

                <h2 className="flex items-center gap-2 text-xl font-bold text-[#0B2942]">

                  <Phone className="h-5 w-5 text-teal-600" />

                  Emergency Contact

                </h2>


                <p className="mt-1 text-sm text-slate-500">

                  Someone we can contact during an emergency.

                </p>

              </div>


              <div className="grid gap-5 md:grid-cols-3">


                {/* NAME */}

                <div>

                  <label className="mb-2 block text-sm font-medium text-slate-700">

                    Name

                  </label>


                  <input
                    value={
                      patient.emergencyName || ""
                    }
                    onChange={e =>
                      updatePatientField(
                        "emergencyName",
                        e.target.value
                      )
                    }
                    placeholder="Rahul Tyagi"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                  />

                </div>


                {/* PHONE */}

                <div>

                  <label className="mb-2 block text-sm font-medium text-slate-700">

                    Phone

                  </label>


                  <input
                    value={
                      patient.emergencyPhone || ""
                    }
                    onChange={e =>
                      updatePatientField(
                        "emergencyPhone",
                        e.target.value
                      )
                    }
                    placeholder="9876543210"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                  />

                </div>


                {/* RELATIONSHIP */}

                <div>

                  <label className="mb-2 block text-sm font-medium text-slate-700">

                    Relationship

                  </label>


                  <input
                    value={
                      patient.emergencyRelation || ""
                    }
                    onChange={e =>
                      updatePatientField(
                        "emergencyRelation",
                        e.target.value
                      )
                    }
                    placeholder="Brother"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                  />

                </div>

              </div>

            </section>


            {/* ================================= */}
            {/* SAVE BUTTON */}
            {/* ================================= */}

            <div className="flex justify-end">

              <button
                type="button"
                onClick={handleSave}
                disabled={saving}
                className="flex items-center gap-2 rounded-xl bg-teal-600 px-6 py-3 font-semibold text-white shadow-lg shadow-teal-600/20 transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-60"
              >

                <Save className="h-5 w-5" />

                {saving
                  ? "Saving..."
                  : "Save Profile"}

              </button>

            </div>


            {/* ================================= */}
            {/* SECURITY */}
            {/* ================================= */}

<section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

  <h2 className="text-xl font-bold text-[#0B2942]">
    Security
  </h2>

  <p className="mt-2 text-sm text-slate-500">
    Change your CureVista account password.
  </p>

  <div className="mt-5 space-y-4">

    <input
      type="password"
      placeholder="Current password"
      value={currentPassword}
      onChange={(e) =>
        setCurrentPassword(e.target.value)
      }
      className="w-full rounded-xl border px-4 py-3"
    />

    <input
      type="password"
      placeholder="New password"
      value={newPassword}
      onChange={(e) =>
        setNewPassword(e.target.value)
      }
      className="w-full rounded-xl border px-4 py-3"
    />

    <input
      type="password"
      placeholder="Confirm new password"
      value={confirmPassword}
      onChange={(e) =>
        setConfirmPassword(e.target.value)
      }
      className="w-full rounded-xl border px-4 py-3"
    />

    <button
      type="button"
      onClick={handleChangePassword}
      disabled={changingPassword}
      className="rounded-xl bg-teal-600 px-5 py-3 font-semibold text-white hover:bg-teal-700 disabled:opacity-50"
    >
      {changingPassword
        ? "Changing..."
        : "Change Password"}
    </button>

  </div>

</section>


          </div>

        </div>

      </section>

    </main>

  );

}