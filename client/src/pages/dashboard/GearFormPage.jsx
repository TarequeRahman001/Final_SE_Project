import { useNavigate, useParams } from "react-router";
import { EmptyState, Field, FormError, Loaded, PageHeading, SubmitButton } from "../../components/ui.jsx";
import { useFetch } from "../../hooks/useFetch.js";
import { useForm } from "../../hooks/useForm.js";
import { useTitle } from "../../hooks/useTitle.js";
import { useToast } from "../../hooks/useToast.js";
import { api } from "../../lib/api.js";
import { clean } from "../../lib/validate.js";

function GearForm({ item, categories }) {
  const navigate = useNavigate();
  const showToast = useToast();
  const form = useForm(
    {
      name: item?.name ?? "",
      category: item?.category?.id ?? categories[0]?.id ?? "",
      description: item?.description ?? "",
      detail: item?.detail ?? "",
      tag: item?.tag ?? "",
      image: item?.image ?? "",
      pricePerDay: item?.pricePerDay ?? "",
      quantity: item?.quantity ?? 1,
    },
    {
      validate: (values) =>
        clean({
          name: values.name.trim().length < 3 && "Enter at least 3 characters.",
          description: values.description.trim().length < 10 && "Enter at least 10 characters.",
          image: !/^https?:\/\/.+/i.test(values.image.trim()) && "Enter a link that starts with https://",
          pricePerDay: !(Number(values.pricePerDay) >= 1) && "Enter a price of at least 1.",
          quantity: !(Number(values.quantity) >= 1) && "Enter at least 1.",
        }),
      onSubmit: async (values) => {
        const body = { ...values, pricePerDay: Number(values.pricePerDay), quantity: Number(values.quantity) };
        const { message } = item
          ? await api(`/gear/${item.id}`, { method: "PATCH", body })
          : await api("/gear", { method: "POST", body });
        showToast(message);
        navigate("/dashboard/gear");
      },
    },
  );

  return (
    <form noValidate onSubmit={form.handleSubmit} className="max-w-2xl space-y-4 rounded-md border border-[#e3e5dd] bg-[#fbfbf8] p-5">
      <FormError>{form.formError}</FormError>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name" {...form.field("name")} />
        <Field label="Category" as="select" {...form.field("category")}>
          {categories.map(({ id, name }) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </Field>
        <Field label="Price per day ($)" type="number" min="1" step="any" {...form.field("pricePerDay")} />
        <Field label="Quantity" type="number" min="1" {...form.field("quantity")} />
        <Field label="Short detail (optional)" maxLength={60} {...form.field("detail")} />
        <Field label="Tag (optional)" maxLength={24} {...form.field("tag")} />
      </div>
      <Field label="Image link" type="url" {...form.field("image")} />
      <Field label="Description" as="textarea" rows={4} maxLength={1000} {...form.field("description")} />
      <SubmitButton busy={form.submitting}>{item ? "Save changes" : "List gear"}</SubmitButton>
    </form>
  );
}

function EditGear({ id, categories }) {
  const state = useFetch("/gear/mine");
  return (
    <Loaded state={state}>
      {({ gear }) => {
        const item = gear.find((entry) => entry.id === id);
        return item ? (
          <GearForm item={item} categories={categories} />
        ) : (
          <EmptyState title="Gear not found.">It may have been deleted.</EmptyState>
        );
      }}
    </Loaded>
  );
}

export default function GearFormPage() {
  const { id } = useParams();
  const title = id ? "Edit gear" : "List new gear";
  useTitle(title);
  const state = useFetch("/categories");
  return (
    <>
      <PageHeading title={title} />
      <Loaded state={state}>
        {({ categories }) =>
          id ? <EditGear key={id} id={id} categories={categories} /> : <GearForm key="new" categories={categories} />
        }
      </Loaded>
    </>
  );
}
