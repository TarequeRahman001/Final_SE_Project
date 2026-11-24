import Subscriber from "../models/Subscriber.js";

/** Answers the same way for new and existing emails, so the list cannot be probed. */
export async function subscribe(req, res) {
  const { email } = req.body;
  await Subscriber.updateOne({ email }, { $setOnInsert: { email } }, { upsert: true });
  res.status(201).json({ success: true, message: "Thanks for subscribing." });
}
