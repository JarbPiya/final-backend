import { Router } from "express";
import { authenticate } from "../middlewares/authenticate.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import { intIdSchema } from "../schemas/common.schema.js";
import {
  createExpenseSchema,
  updateExpenseSchema,
} from "../schemas/expense.schema.js";
import { expenseController } from "../controllers/expense.controller.js";
export const expenseRouter = Router();

expenseRouter.use(authenticate);

expenseRouter.post(
  "/",
  validate({ body: createExpenseSchema }),
  expenseController.create,
);

expenseRouter.put(
  "/:id",
  validate({ body: updateExpenseSchema, params: intIdSchema }),
  expenseController.update,
);

expenseRouter.get("/", expenseController.getAll);
