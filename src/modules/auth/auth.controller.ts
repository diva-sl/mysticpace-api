import { Request, Response } from "express";

import {
  registerUser,
  loginUser,
  forgotPasswordService,
  resetPasswordService,
} from "./auth.service";

export const register = async (req: Request, res: Response) => {
  const user = await registerUser(req.body);

  res.status(201).json({
    success: true,
    message: "Registration successful",
    data: user,
  });
};

export const login = async (req: Request, res: Response) => {
  const result = await loginUser(req.body.email, req.body.password);

  res.status(200).json({
    success: true,
    message: "Login successful",
    data: result,
  });
};

export const me = async (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    data: req.user,
  });
};

export const forgotPassword = async (req: Request, res: Response) => {
  const token = await forgotPasswordService(req.body.email);

  res.status(200).json({
    success: true,
    message: "Reset token generated",
    token,
  });
};

export const resetPassword = async (req: Request, res: Response) => {
  await resetPasswordService(req.body.token, req.body.password);

  res.status(200).json({
    success: true,
    message: "Password reset successful",
  });
};
