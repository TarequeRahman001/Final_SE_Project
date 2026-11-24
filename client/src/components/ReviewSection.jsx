import { useAuth } from "../hooks/useAuth.js";
import { useFetch } from "../hooks/useFetch.js";
import { useForm } from "../hooks/useForm.js";
import { useToast } from "../hooks/useToast.js";
import { api } from "../lib/api.js";
import { clean } from "../lib/validate.js";
import { Field, FormError, Loaded, SubmitButton } from "./ui.jsx";

function ReviewForm({ gearId, onAdded }) {
  const form = useForm(
    { rating: "5", comment: "" },
    {
      validate: ({ comment }) => clean({ comment: comment.trim().length < 5 && "Enter at least 5 characters." }),
      onSubmit: async ({ rating, comment }) => {
        await api(`/gear/${gearId}/reviews`, { method: "POST", body: { rating: Number(rating), comment } });
        onAdded();
      },
    },
  );
  return (
    <form noValidate onSubmit={form.handleSubmit} className="mt-5 max-w-xl space-y-4 rounded-md border border-[#e3e5dd] bg-[#fbfbf8] p-5">
      <h3 className="text-sm font-bold">How was your rental?</h3>
      <FormError>{form.formError}</FormError>
      <Field label="Rating" as="select" {...form.field("rating")}>
        {[5, 4, 3, 2, 1].map((n) => (
          <option key={n} value={n}>
            {"★".repeat(n)} ({n})
          </option>
        ))}
      </Field>
      <Field label="Comment" as="textarea" rows={3} maxLength={500} {...form.field("comment")} />
      <SubmitButton busy={form.submitting}>Add review</SubmitButton>
    </form>
  );
}

function MyReviewForm({ gearId, reviews, onAdded }) {
  const { user } = useAuth();
  const { data } = useFetch("/bookings/mine");
  const hasRented = data?.bookings.some((b) => b.gear?.id === gearId && b.status === "completed");
  const hasReviewed = reviews.some((review) => review.user?.id === user.id);
  return hasRented && !hasReviewed ? <ReviewForm gearId={gearId} onAdded={onAdded} /> : null;
}

export default function ReviewSection({ gearId, onChange }) {
  const { user } = useAuth();
  const showToast = useToast();
  const state = useFetch(`/gear/${gearId}/reviews`);
  const refresh = (message) => {
    showToast(message);
    state.reload();
    onChange();
  };
  const remove = async (id) => {
    try {
      refresh((await api(`/reviews/${id}`, { method: "DELETE" })).message);
    } catch (error) {
      showToast(error.message, "error");
    }
  };

  return (
    <section className="mt-12 border-t border-[#e5e7de] pt-8">
      <h2 className="font-[Manrope,sans-serif] text-2xl font-bold tracking-[-0.045em]">Reviews</h2>
      <Loaded state={state}>
        {({ reviews }) => (
          <>
            {user && <MyReviewForm gearId={gearId} reviews={reviews} onAdded={() => refresh("Thanks for your review.")} />}
            {reviews.length === 0 && <p className="mt-3 text-sm text-[#686e65]">No reviews yet.</p>}
            <ul className="mt-5 grid gap-4 md:grid-cols-2">
              {reviews.map((review) => (
                <li key={review.id} className="rounded-md border border-[#e3e5dd] p-4">
                  <div className="flex items-center justify-between text-sm">
                    <b>{review.user?.name}</b>
                    <span role="img" aria-label={`${review.rating} out of 5`} className="text-[#6f7f2c]">
                      {"★".repeat(review.rating)}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-[#555b53]">{review.comment}</p>
                  {user && (user.role === "admin" || user.id === review.user?.id) && (
                    <button className="mt-2 text-xs text-[#a8442b] underline" onClick={() => remove(review.id)}>
                      Delete
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </>
        )}
      </Loaded>
    </section>
  );
}
