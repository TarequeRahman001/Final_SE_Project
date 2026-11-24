import { Field, FormError, PageHeading, SubmitButton } from "../../components/ui.jsx";
import { useAuth } from "../../hooks/useAuth.js";
import { useForm } from "../../hooks/useForm.js";
import { useTitle } from "../../hooks/useTitle.js";
import { useToast } from "../../hooks/useToast.js";
import { clean, passwordProblem } from "../../lib/validate.js";

const card = "max-w-xl space-y-4 rounded-md border border-[#e3e5dd] bg-[#fbfbf8] p-5";

export default function ProfilePage() {
  useTitle("Profile");
  const { user, updateProfile, changePassword } = useAuth();
  const showToast = useToast();

  const profile = useForm(
    { name: user.name, phone: user.phone ?? "" },
    {
      validate: ({ name }) => clean({ name: name.trim().length < 2 && "Enter at least 2 characters." }),
      onSubmit: async (values) => {
        await updateProfile(values);
        showToast("Profile updated.");
      },
    },
  );
  const password = useForm(
    { currentPassword: "", newPassword: "" },
    {
      validate: ({ currentPassword, newPassword }) =>
        clean({
          currentPassword: !currentPassword && "Enter your current password.",
          newPassword: passwordProblem(newPassword),
        }),
      onSubmit: async (values, { reset }) => {
        await changePassword(values);
        reset();
        showToast("Password changed. Other devices have been signed out.");
      },
    },
  );

  return (
    <>
      <PageHeading title="Profile" />
      <form noValidate onSubmit={profile.handleSubmit} className={card}>
        <FormError>{profile.formError}</FormError>
        <Field label="Email" value={user.email} disabled readOnly />
        <Field label="Name" autoComplete="name" {...profile.field("name")} />
        <Field label="Phone (optional)" type="tel" autoComplete="tel" {...profile.field("phone")} />
        <SubmitButton busy={profile.submitting}>Save profile</SubmitButton>
      </form>
      <form noValidate onSubmit={password.handleSubmit} className={`${card} mt-6`}>
        <h2 className="font-bold">Change password</h2>
        <FormError>{password.formError}</FormError>
        <Field
          label="Current password"
          type="password"
          autoComplete="current-password"
          {...password.field("currentPassword")}
        />
        <Field label="New password" type="password" autoComplete="new-password" {...password.field("newPassword")} />
        <SubmitButton busy={password.submitting}>Change password</SubmitButton>
      </form>
    </>
  );
}
