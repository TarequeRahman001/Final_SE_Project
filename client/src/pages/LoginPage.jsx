import { Link, useLocation } from "react-router";
import AuthCard from "../components/AuthCard.jsx";
import { Field, FormError, SubmitButton } from "../components/ui.jsx";
import { useAuth } from "../hooks/useAuth.js";
import { useForm } from "../hooks/useForm.js";
import { useTitle } from "../hooks/useTitle.js";
import { clean, isEmail } from "../lib/validate.js";

export default function LoginPage() {
  useTitle("Log in");
  const { login } = useAuth();
  const { state } = useLocation();
  // GuestRoute redirects once the user is logged in.
  const form = useForm(
    { email: "", password: "" },
    {
      validate: ({ email, password }) =>
        clean({
          email: !isEmail(email) && "Enter a valid email address.",
          password: !password && "Enter your password.",
        }),
      onSubmit: login,
    },
  );

  return (
    <AuthCard title="Welcome back." intro="Log in to book gear and manage your rentals.">
      <form noValidate onSubmit={form.handleSubmit} className="space-y-4">
        <FormError>{form.formError}</FormError>
        <Field label="Email" type="email" autoComplete="email" {...form.field("email")} />
        <Field label="Password" type="password" autoComplete="current-password" {...form.field("password")} />
        <SubmitButton busy={form.submitting} className="w-full">
          Log in
        </SubmitButton>
      </form>
      <p className="mt-5 text-center text-sm text-[#686e65]">
        New here?{" "}
        <Link className="font-bold text-[#17211a] underline" to="/register" state={state}>
          Create an account
        </Link>
      </p>
    </AuthCard>
  );
}
