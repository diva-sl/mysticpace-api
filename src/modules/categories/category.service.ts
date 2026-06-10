import { Category } from "./category.model";

export const createCategoryService = async (payload: any) => {
  const exists = await Category.findOne({
    slug: payload.slug,
  });

  if (exists) {
    throw new Error("Category already exists");
  }

  return await Category.create(payload);
};

export const getCategoriesService = async () => {
  return await Category.find({
    isActive: true,
  }).sort({
    name: 1,
  });
};

export const getCategoryByIdService = async (id: string) => {
  return await Category.findById(id);
};

export const updateCategoryService = async (id: string, payload: any) => {
  return await Category.findByIdAndUpdate(id, payload, {
    new: true,
  });
};

export const deleteCategoryService = async (id: string) => {
  return await Category.findByIdAndDelete(id);
};
