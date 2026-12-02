import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  User,
  HeartPulse,
  Phone,
  Camera,
  Save,
  Upload,
  ShieldCheck,
} from "lucide-react";

import {
  getProfile,
  updateProfile,
} from "../../api/profileapi";

import {
  uploadAvatar,
} from "../../api/uploadApi";

import { changePassword } from "../../api/authApi";

import { Button } from "../../components/ui/Button";
import { PageHeader } from "../../components/ui/SectionHeading";
import { Field, Input, Textarea, Select } from "../../components/ui/Input";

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

      <div className="cv-fade-in flex min-h-screen items-center justify-center bg-slate-50">

        <div className="h-10 w-10 animate-spin rounded-full border-4 border-brand-100 border-t-brand-600" />

      </div>

    );

  }


  // ========================================
  // USER NOT FOUND
  // ========================================

  if (!user) {

    return (

      <div className="cv-fade-in flex min-h-screen items-center justify-center bg-slate-50">

        <div className="cv-card p-8 text-center">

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

    <main className="cv-fade-in min-h-screen bg-slate-50">


      {/* ================================== */}
      {/* HEADER */}
      {/* ================================== */}

      <PageHeader
        eyebrow="CureVista"
        title="My profile"
        subtitle="Manage your personal and health information."
      />


      {/* ================================== */}
      {/* CONTENT */}
      {/* ================================== */}

      <section className="cv-container py-10">

        <div className="grid gap-6 lg:grid-cols-[300px_1fr]">


          {/* ================================= */}
          {/* PROFILE SUMMARY CARD */}
          {/* ================================= */}

          <aside className="cv-card h-fit lg:sticky lg:top-8">


            {/* PROFILE IMAGE */}

            <div className="flex flex-col items-center">


              <div className="relative">


                {/* IMAGE */}

                {user.image ? (

                  <img
                    src={user.image}
                    alt={user.name}
                    className="h-28 w-28 rounded-full object-cover ring-4 ring-brand-100"
                  />

                ) : (

                  <div className="flex h-28 w-28 items-center justify-center rounded-full bg-brand-50">

                    <User className="h-12 w-12 text-brand-600" />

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
                  className="absolute bottom-0 right-0 flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-white shadow-md transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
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

              <h2 className="mt-4 text-lg font-bold text-slate-900">

                {user.name}

              </h2>


              {/* EMAIL */}

              <p className="mt-1 break-all px-4 text-center text-sm text-slate-500">

                {user.email}

              </p>


              {/* ROLE */}

              <span className="cv-chip mt-3 bg-brand-50 text-brand-700 ring-1 ring-brand-100">

                {user.role}

              </span>


              {/* UPLOAD TEXT */}

              <button
                type="button"
                onClick={
                  handleOpenFilePicker
                }
                disabled={uploadingImage}
                className="mt-4 flex items-center gap-2 text-sm font-medium text-brand-600 transition hover:text-brand-700 disabled:opacity-50"
              >

                <Upload className="h-4 w-4" />

                {uploadingImage
                  ? "Uploading..."
                  : "Change profile picture"}

              </button>

            </div>


            {/* SAVE BUTTON */}

            <div className="mt-6 border-t border-slate-100 pt-5">

              <Button
                type="button"
                onClick={handleSave}
                disabled={saving}
                className="w-full"
              >

                <Save className="h-5 w-5" />

                {saving
                  ? "Saving..."
                  : "Save Profile"}

              </Button>

            </div>


          </aside>


          {/* ================================= */}
          {/* RIGHT SIDE */}
          {/* ================================= */}

          <div className="space-y-6">


            {/* ================================= */}
            {/* PERSONAL INFORMATION */}
            {/* ================================= */}

            <section className="cv-card p-6 sm:p-8">


              <div className="mb-6">

                <h2 className="flex items-center gap-2 text-xl font-bold tracking-tight text-slate-900">

                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand-600">

                    <User className="h-5 w-5" />

                  </span>

                  Personal Information

                </h2>


                <p className="mt-2 text-sm text-slate-500">

                  Keep your contact information up to date.

                </p>

              </div>


              <div className="grid gap-5 md:grid-cols-2">


                {/* NAME */}

                <Field
                  label="Full Name"
                  htmlFor="profile-name"
                >

                  <Input
                    id="profile-name"
                    value={user.name}
                    onChange={e =>
                      updateUserField(
                        "name",
                        e.target.value
                      )
                    }
                  />

                </Field>


                {/* EMAIL */}

                <Field
                  label="Email"
                  htmlFor="profile-email"
                >

                  <Input
                    id="profile-email"
                    value={user.email}
                    disabled
                  />

                </Field>


                {/* PHONE */}

                <Field
                  label="Phone"
                  htmlFor="profile-phone"
                >

                  <Input
                    id="profile-phone"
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
                  />

                </Field>


                {/* ADDRESS */}

                <Field
                  label="Address"
                  htmlFor="profile-address"
                >

                  <Input
                    id="profile-address"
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
                  />

                </Field>

              </div>

            </section>


            {/* ================================= */}
            {/* HEALTH INFORMATION */}
            {/* ================================= */}

            <section className="cv-card p-6 sm:p-8">


              <div className="mb-6">

                <h2 className="flex items-center gap-2 text-xl font-bold tracking-tight text-slate-900">

                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy-50 text-navy-700">

                    <HeartPulse className="h-5 w-5" />

                  </span>

                  Health Information

                </h2>


                <p className="mt-2 text-sm text-slate-500">

                  This information helps healthcare providers understand your basic health profile.

                </p>

              </div>


              <div className="grid gap-5 md:grid-cols-2">


                {/* AGE */}

                <Field
                  label="Age"
                  htmlFor="profile-age"
                >

                  <Input
                    id="profile-age"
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
                  />

                </Field>


                {/* GENDER */}

                <Field
                  label="Gender"
                  htmlFor="profile-gender"
                >

                  <Select
                    id="profile-gender"
                    value={
                      patient.gender || ""
                    }
                    onChange={e =>
                      updatePatientField(
                        "gender",
                        e.target.value
                      )
                    }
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

                  </Select>

                </Field>


                {/* BLOOD GROUP */}

                <Field
                  label="Blood Group"
                  htmlFor="profile-blood-group"
                >

                  <Select
                    id="profile-blood-group"
                    value={
                      patient.bloodGroup || ""
                    }
                    onChange={e =>
                      updatePatientField(
                        "bloodGroup",
                        e.target.value
                      )
                    }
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

                  </Select>

                </Field>


                {/* HEIGHT */}

                <Field
                  label="Height (cm)"
                  htmlFor="profile-height"
                >

                  <Input
                    id="profile-height"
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
                  />

                </Field>


                {/* WEIGHT */}

                <Field
                  label="Weight (kg)"
                  htmlFor="profile-weight"
                >

                  <Input
                    id="profile-weight"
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
                  />

                </Field>

              </div>


              {/* ALLERGIES */}

              <Field
                label="Allergies"
                htmlFor="profile-allergies"
                className="mt-5"
              >

                <Textarea
                  id="profile-allergies"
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
                />

              </Field>


              {/* MEDICAL HISTORY */}

              <Field
                label="Medical History"
                htmlFor="profile-medical-history"
                className="mt-5"
              >

                <Textarea
                  id="profile-medical-history"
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
                />

              </Field>


              {/* CURRENT MEDICINES */}

              <Field
                label="Current Medicines"
                htmlFor="profile-current-medicines"
                className="mt-5"
              >

                <Textarea
                  id="profile-current-medicines"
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
                />

              </Field>


              {/* PREVIOUS SURGERIES */}

              <Field
                label="Previous Surgeries"
                htmlFor="profile-previous-surgeries"
                className="mt-5"
              >

                <Textarea
                  id="profile-previous-surgeries"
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
                />

              </Field>

            </section>


            {/* ================================= */}
            {/* EMERGENCY CONTACT */}
            {/* ================================= */}

            <section className="cv-card p-6 sm:p-8">


              <div className="mb-6">

                <h2 className="flex items-center gap-2 text-xl font-bold tracking-tight text-slate-900">

                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-600">

                    <Phone className="h-5 w-5" />

                  </span>

                  Emergency Contact

                </h2>


                <p className="mt-2 text-sm text-slate-500">

                  Someone we can contact during an emergency.

                </p>

              </div>


              <div className="grid gap-5 md:grid-cols-3">


                {/* NAME */}

                <Field
                  label="Name"
                  htmlFor="profile-emergency-name"
                >

                  <Input
                    id="profile-emergency-name"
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
                  />

                </Field>


                {/* PHONE */}

                <Field
                  label="Phone"
                  htmlFor="profile-emergency-phone"
                >

                  <Input
                    id="profile-emergency-phone"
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
                  />

                </Field>


                {/* RELATIONSHIP */}

                <Field
                  label="Relationship"
                  htmlFor="profile-emergency-relation"
                >

                  <Input
                    id="profile-emergency-relation"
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
                  />

                </Field>

              </div>

            </section>


            {/* ================================= */}
            {/* SECURITY */}
            {/* ================================= */}

            <section className="cv-card p-6 sm:p-8">

              <h2 className="flex items-center gap-2 text-xl font-bold tracking-tight text-slate-900">

                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy-50 text-navy-700">

                  <ShieldCheck className="h-5 w-5" />

                </span>

                Security

              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Change your CureVista account password.
              </p>

              <div className="mt-6 grid gap-5 md:grid-cols-3">


                <Field
                  label="Current password"
                  htmlFor="profile-current-password"
                >

                  <Input
                    id="profile-current-password"
                    type="password"
                    placeholder="Current password"
                    value={currentPassword}
                    onChange={(e) =>
                      setCurrentPassword(e.target.value)
                    }
                  />

                </Field>


                <Field
                  label="New password"
                  htmlFor="profile-new-password"
                  hint="Minimum 8 characters"
                >

                  <Input
                    id="profile-new-password"
                    type="password"
                    placeholder="New password"
                    value={newPassword}
                    onChange={(e) =>
                      setNewPassword(e.target.value)
                    }
                  />

                </Field>


                <Field
                  label="Confirm new password"
                  htmlFor="profile-confirm-password"
                >

                  <Input
                    id="profile-confirm-password"
                    type="password"
                    placeholder="Confirm new password"
                    value={confirmPassword}
                    onChange={(e) =>
                      setConfirmPassword(e.target.value)
                    }
                  />

                </Field>

              </div>

              <div className="mt-6">

                <Button
                  type="button"
                  variant="navy"
                  onClick={handleChangePassword}
                  disabled={changingPassword}
                >

                  {changingPassword
                    ? "Changing..."
                    : "Change Password"}

                </Button>

              </div>

            </section>


          </div>

        </div>

      </section>

    </main>

  );

}
