import { prisma } from "../db/prisma.js";
import { createError } from "../utils/create-error.js";

export const expenseService = {};

expenseService.create = (userId, input) =>
  prisma.todo.create({
    data: {
      userId,
      ...input,
    },
  });

expenseService.update = async (id, userId, input) => {
  const expense = await prisma.expense.findUnique({
    where: { id },
  });
  if (!expense) {
    createError(404, `Expense item with id: ${id} not found`);
  }

  if (userId !== expense.userId) {
    createError(403, "You do not have permission to perform this action");
  }

  return prisma.expense.update({
    where: { id },
    data: {
      ...input,
    },
  });
};

expenseService.findAll = (userId) =>
  prisma.expense.findMany({
    where: { userId },
    orderBy: {
      updatedAt: "desc",
    },
  });
