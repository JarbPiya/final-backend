import { expenseService } from "../services/expense.service.js";

export const expenseController = {};

expenseController.create = async (req, res) => {
  const todo = await expenseService.create(req.user.id, req.body);
  res.status(201).json({ todo });
};

expenseController.update = async (req, res) => {
  console.log("req.params.id", req.params.id);
  console.log("req.user.id", req.user.id);
  const todo = await expenseService.update(
    req.params.id,
    req.user.id,
    req.body,
  );
  res.status(200).json({ todo });
};

expenseController.getAll = async (req, res) => {
  const todos = await expenseService.findAll(req.user.id);
  res.status(200).json({ todos });
};
