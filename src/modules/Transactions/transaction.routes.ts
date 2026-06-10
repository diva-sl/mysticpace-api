import { Router } from "express";

import {
  createOrderController,
  verifyPaymentController,
  myTransactions,
} from "./transaction.controller";

import { protect } from "../../middleware/auth.middleware";

const router = Router();

router.post("/create-order", createOrderController);

router.post("/verify-payment", verifyPaymentController);

router.get("/my-transactions", protect, myTransactions);

export default router;
