import Booking from "../models/Booking.js";
import Category from "../models/Category.js";
import Favorite from "../models/Favorite.js";
import Gear from "../models/Gear.js";
import RefreshToken from "../models/RefreshToken.js";
import Review from "../models/Review.js";
import Subscriber from "../models/Subscriber.js";
import User from "../models/User.js";
import { DAY_MS } from "../utils/dates.js";
import { slugify } from "../utils/slugify.js";

// Sample accounts for local demonstrations only.
export const DEMO_PASSWORD = "GearUp123";
const people = [
  { name: "Demo Admin", email: "admin@gearup.test", role: "admin" },
  { name: "Olive Owner", email: "owner@gearup.test", role: "owner" },
  { name: "Otis Outfitter", email: "owner2@gearup.test", role: "owner" },
  { name: "Casey Customer", email: "customer@gearup.test", role: "customer" },
  { name: "Riley Renter", email: "customer2@gearup.test", role: "customer" },
];

const photo = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=85`;
const items = [
  ["Trek Marlin 7", "Mountain bikes", 38, "photo-1534146789009-76ed5060ec70", "BESTSELLER", "Hardtail · 29” wheels", "A dependable hardtail for forest roads and flowing singletrack. Tuned and safety-checked before every rental."],
  ["The North Face Wawona 6", "Camping", 24, "photo-1478131143081-80f7f84ca84d", "WEEKEND PICK", "6 person · 3 season", "Room for the whole crew, tall enough to stand up in, and quick to pitch with two people."],
  ["Osprey Atmos AG 65", "Hiking", 18, "photo-1622260614153-03223fb72052", "TRAIL READY", "65L · Anti-gravity", "A comfortable pack for trips of three to five days, with a ventilated back panel and a rain cover."],
  ["Salomon QST 92", "Snow sports", 42, "photo-1470770841072-f978cf4d019e", "FRESH SNOW", "All mountain · 2025", "Versatile skis that feel at home on groomers and in soft snow. Bindings adjusted at pickup."],
  ["Specialized Rockhopper", "Mountain bikes", 32, "photo-1485965120184-e220f721d03e", "TRAIL FAVORITE", "27.5” · Aluminum frame", "A light and playful bike for riders getting into the trails. Helmet available on request."],
  ["REI Co-op Half Dome 2+", "Camping", 19, "photo-1504280390367-361c6d9f38f4", "LIGHT & EASY", "2 person · 3 season", "A roomy two-person tent with two doors, two vestibules and a footprint included."],
  ["Black Diamond Trail Cork", "Hiking", 8, "photo-1551632811-561732d1e306", "DAY HIKE", "Adjustable · Pair", "Adjustable trekking poles with cork grips that stay comfortable on long descents."],
  ["Burton Custom Snowboard", "Snow sports", 35, "photo-1517299321609-52687d1bc55a", "ALL-MOUNTAIN", "Directional · 158 cm", "A classic all-mountain board. Freshly waxed, with bindings included."],
  ["Patagonia Black Hole 55L", "Camping", 12, "photo-1553062407-98eeb64c6a62", "PACK & GO", "55L · Weather resistant", "A tough duffel that shrugs off rain and rough handling. Carry it as a bag or a backpack."],
  ["Garmin inReach Mini 2", "Hiking", 14, "photo-1500530855697-b586d89ba3ee", "OFF-GRID READY", "Satellite communicator", "Two-way messaging and SOS where phones have no signal. Comes fully charged."],
  ["YETI Roadie 24 Cooler", "Camping", 15, "photo-1478131143081-80f7f84ca84d", "CAMP ESSENTIAL", "24 cans · Hard cooler", "Keeps food and drinks cold all weekend and fits behind a car seat."],
  ["GoPro HERO12 Black", "Water sports", 22, "photo-1502680390469-be75c86b636f", "CAPTURE IT", "5.3K · Waterproof", "An action camera with a floating grip, a chest mount and two spare batteries."],
];
const comments = [
  [5, "Spotless, well looked after and exactly as described."],
  [4, "Great gear and an easy pickup. Would rent again."],
];

/** Replaces all data with the sample set. */
export async function seedDatabase(password = DEMO_PASSWORD) {
  await Promise.all(
    [Booking, Category, Favorite, Gear, RefreshToken, Review, Subscriber, User].map((model) => model.deleteMany({})),
  );

  const [, owner, owner2, customer, customer2] = await User.create(
    people.map((person) => ({ ...person, password })),
    { ordered: true },
  );
  const categories = await Category.create(
    [...new Set(items.map((item) => item[1]))].map((name) => ({ name, slug: slugify(name) })),
    { ordered: true },
  );

  // Created in reverse, so the first item above is the newest listing.
  const gear = [];
  for (const [index, item] of [...items.entries()].reverse()) {
    const [name, category, pricePerDay, image, tag, detail, description] = item;
    gear[index] = await Gear.create({
      name,
      slug: slugify(name),
      description,
      detail,
      tag,
      pricePerDay,
      image: photo(image),
      quantity: index % 3 === 0 ? 2 : 1,
      category: categories.find((c) => c.name === category)._id,
      owner: index % 2 ? owner2._id : owner._id,
    });
  }

  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  const book = (item, renter, offset, days, status) =>
    Booking.create({
      gear: item._id,
      renter: renter._id,
      owner: item.owner,
      startDate: new Date(today.getTime() + offset * DAY_MS),
      endDate: new Date(today.getTime() + (offset + days - 1) * DAY_MS),
      days,
      pricePerDay: item.pricePerDay,
      totalPrice: item.pricePerDay * days,
      status,
    });

  // Reviews need a completed rental, so each reviewed item gets one.
  for (const [index, item] of gear.slice(0, 8).entries()) {
    await book(item, customer, -30 - index, 2, "completed");
    await Review.create({ gear: item._id, user: customer._id, rating: 5 - (index % 2), comment: comments[index % 2][1] });
    if (index % 2 === 0) {
      await book(item, customer2, -60 - index, 3, "completed");
      await Review.create({ gear: item._id, user: customer2._id, rating: 4, comment: comments[1][1] });
    }
    await Review.updateGearRating(item._id);
  }
  await book(gear[8], customer, 10, 3, "pending");
  await book(gear[9], customer, 5, 2, "approved");
  await book(gear[10], customer2, 0, 2, "active");
  // A completed rental without a review, so reviewing can be demonstrated.
  await book(gear[11], customer, -10, 2, "completed");
  await Favorite.create([
    { user: customer._id, gear: gear[0]._id },
    { user: customer._id, gear: gear[5]._id },
  ]);
}
