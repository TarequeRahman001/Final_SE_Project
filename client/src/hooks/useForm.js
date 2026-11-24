import { useState } from "react";

/** Controlled form state with validation and server errors shown per field. */
export function useForm(initialValues, { validate = () => ({}), onSubmit }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = ({ target }) => {
    const value = target.type === "checkbox" ? target.checked : target.value;
    setValues((current) => ({ ...current, [target.name]: value }));
    setErrors((current) => ({ ...current, [target.name]: undefined }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError("");
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;

    setSubmitting(true);
    try {
      await onSubmit(values, { reset: () => setValues(initialValues) });
    } catch (error) {
      setErrors(error.fields ?? {});
      setFormError(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  const field = (name) => ({ name, value: values[name], onChange: handleChange, error: errors[name] });
  return { values, setValues, formError, submitting, handleChange, handleSubmit, field };
}
