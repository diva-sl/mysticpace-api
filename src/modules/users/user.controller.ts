import { Request, Response } from "express";

import { getProfileService, updateProfileService } from "./user.service";

export const getProfile = async (req: Request, res: Response) => {
  const user = await getProfileService(req.user.id);

  res.status(200).json({
    success: true,
    data: user,
  });
};

export const updateProfile = async (req: Request, res: Response) => {
  const user = await updateProfileService(req.user.id, req.body);

  res.status(200).json({
    success: true,
    data: user,
  });
};
