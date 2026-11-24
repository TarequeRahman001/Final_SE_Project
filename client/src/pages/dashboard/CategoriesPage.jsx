import { Field, FormError, Loaded, PageHeading, SubmitButton } from "../../components/ui.jsx";
import { useFetch } from "../../hooks/useFetch.js";
import { useForm } from "../../hooks/useForm.js";
import { useTitle } from "../../hooks/useTitle.js";
import { useToast } from "../../hooks/useToast.js";
import { api } from "../../lib/api.js";
import { clean } from "../../lib/validate.js";

export default function CategoriesPage() {
  useTitle("Categories");
  const showToast = useToast();
  const state = useFetch("/categories");
  const form = useForm(
    { name: "" },
    {
      validate: ({ name }) => clean({ name: name.trim().length < 2 && "Enter at least 2 characters." }),
      onSubmit: async (values, { reset }) => {
        showToast((await api("/categories", { method: "POST", body: values })).message);
        reset();
        state.reload();
      },
    },
  );
  const run = async (request) => {
    try {
      showToast((await request()).message);
      state.reload();
    } catch (error) {
      showToast(error.message, "error");
    }
  };
  const rename = ({ id, name }) => {
    const next = window.prompt("New name", name)?.trim();
    if (next && next !== name) run(() => api(`/categories/${id}`, { method: "PATCH", body: { name: next } }));
  };
  const remove = ({ id, name }) => {
    if (window.confirm(`Delete "${name}"?`)) run(() => api(`/categories/${id}`, { method: "DELETE" }));
  };

  return (
    <>
      <PageHeading title="Categories" />
      <form noValidate onSubmit={form.handleSubmit} className="mb-6 max-w-xl space-y-3">
        <FormError>{form.formError}</FormError>
        <div className="flex items-end gap-3">
          <Field label="New category" className="flex-1" {...form.field("name")} />
          <SubmitButton busy={form.submitting}>Add</SubmitButton>
        </div>
      </form>
      <Loaded state={state}>
        {({ categories }) => (
          <ul className="max-w-xl divide-y divide-[#e3e5dd] rounded-md border border-[#e3e5dd] bg-[#fbfbf8]">
            {categories.map((category) => (
              <li key={category.id} className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm">
                <span className="font-semibold">{category.name}</span>
                <span className="flex gap-2">
                  <button className="btn btn-outline btn-sm" onClick={() => rename(category)}>
                    Rename
                  </button>
                  <button className="btn btn-ghost btn-sm text-[#a8442b]" onClick={() => remove(category)}>
                    Delete
                  </button>
                </span>
              </li>
            ))}
          </ul>
        )}
      </Loaded>
    </>
  );
}
