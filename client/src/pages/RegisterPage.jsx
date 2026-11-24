import { Link, useLocation, useSearchParams } from "react-router";
import AuthCard from "../components/AuthCard.jsx";
import { Field, FormError, SubmitButton } from "../components/ui.jsx";
import { useAuth } from "../hooks/useAuth.js";
import { useForm } from "../hooks/useForm.js";
import { useTitle } from "../hooks/useTitle.js";
import { clean, isEmail, passwordProblem } from "../lib/validate.js";

export default function RegisterPage() {
  useTitle("Create an account");
  const { register } = useAuth();
  const { state } = useLocation();
  const [params] = useSearchParams();
  const form = useForm(
    {
      name: "",
      email: "",
      password: "",
      confirm: "",
      role: params.get("role") === "owner" ? "owner" : "customer",
    },
    {
      validate: ({ name, email, password, confirm }) =>
        clean({
          name: name.trim().length < 2 && "Enter at least 2 characters.",
          email: !isEmail(email) && "Enter a valid email address.",
          password: passwordProblem(password),
          confirm: confirm !== password && "The passwords do not match.",
        }),
      onSubmit: ({ confirm: _confirm, ...details }) => register(details),
    },
  );

  return (
    <AuthCard title="Get out there." intro="Create an account to rent gear or list your own.">
      <form noValidate onSubmit={form.handleSubmit} className="space-y-4">
        <FormError>{form.formError}</FormError>
        <Field label="Name" autoComplete="name" {...form.field("name")} />
        <Field label="Email" type="email" autoComplete="email" {...form.field("email")} />
        <Field label="Password" type="password" autoComplete="new-password" {...form.field("password")} />
        <Field label="Confirm password" type="password" autoComplete="new-password" {...form.field("confirm")} />
        <Field label="I want to" as="select" {...form.field("role")}>
          <option value="customer">Rent gear</option>
          <option value="owner">List my gear</option>
        </Field>
        <SubmitButton busy={form.submitting} className="w-full">
          Create account
        </SubmitButton>
      </form>
      <p className="mt-5 text-center text-sm text-[#686e65]">
        Already have an account?{" "}
        <Link className="font-bold text-[#17211a] underline" to="/login" state={state}>
          Log in
        </Link>
      </p>
    </AuthCard>
  );
}
