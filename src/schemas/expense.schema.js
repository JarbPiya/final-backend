import z from "zod";

export const createExpenseSchema = z.object({
  title: z.string("Title must be a string").trim().min(1, "Title is required"),
  type: z.enum("EXPENSE | INCOME"),
  amount: z.int("Amount must be a number").positive(),
  transactionDate: z.iso.date("Invalid ISO date format"),
  note: z.string().optional(),
});

export const updateExpenseSchema = createExpenseSchema.partial();
