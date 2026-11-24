import Category from "../models/Category.js";
import Gear from "../models/Gear.js";
import ApiError from "../utils/ApiError.js";
import { slugify } from "../utils/slugify.js";

export async function listCategories(_req, res) {
  const categories = await Category.find().sort("name");
  res.json({ success: true, data: { categories } });
}

export async function createCategory(req, res) {
  const { name } = req.body;
  const category = await Category.create({ name, slug: slugify(name) });
  res.status(201).json({ success: true, message: "Category created.", data: { category } });
}

export async function updateCategory(req, res) {
  const { name } = req.body;
  const category = await Category.findByIdAndUpdate(
    req.params.id,
    { name, slug: slugify(name) },
    { new: true, runValidators: true },
  );
  if (!category) throw new ApiError(404, "Category not found.");
  res.json({ success: true, message: "Category updated.", data: { category } });
}

export async function deleteCategory(req, res) {
  if (await Gear.exists({ category: req.params.id })) {
    throw new ApiError(409, "This category still contains gear. Move or remove the gear first.");
  }
  const category = await Category.findByIdAndDelete(req.params.id);
  if (!category) throw new ApiError(404, "Category not found.");
  res.json({ success: true, message: "Category deleted." });
}
