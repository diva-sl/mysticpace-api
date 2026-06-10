import { Request, Response } from "express";

import {
  createCategoryService,
  getCategoriesService,
  getCategoryByIdService,
  updateCategoryService,
  deleteCategoryService,
} from "./category.service";

export const createCategory = async (req: Request, res: Response) => {
  try {
    const category = await createCategoryService(req.body);

    res.status(201).json({
      success: true,
      message: "Category created successfully",
      data: category,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const getCategories = async (req: Request, res: Response) => {
  const categories = await getCategoriesService();

  res.status(200).json({
    success: true,
    data: categories,
  });
};

export const getCategoryById = async (req: Request, res: Response) => {
  const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const category = await getCategoryByIdService(id);

  res.status(200).json({
    success: true,
    data: category,
  });
};

export const updateCategory = async (req: Request, res: Response) => {
  const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const category = await updateCategoryService(id, req.body);

  res.status(200).json({
    success: true,
    message: "Category updated successfully",
    data: category,
  });
};

export const deleteCategory = async (req: Request, res: Response) => {
  const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  await deleteCategoryService(id);

  res.status(200).json({
    success: true,
    message: "Category deleted successfully",
  });
};
