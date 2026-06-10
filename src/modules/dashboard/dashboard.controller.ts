import { Request, Response } from "express";

import { dashboardSummary } from "./dashboard.service";

export const getDashboard = async (req: Request, res: Response) => {
  const data = await dashboardSummary(req.user.id);

  res.status(200).json({
    success: true,
    data,
  });
};
