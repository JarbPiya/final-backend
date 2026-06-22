import express from "express";
import "dotenv/config";
import { env } from "./config/env.js";
import { notFoundMiddleware } from "./middlewares/not-found.middleware.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";
import { authRouter } from "./routes/auth.route.js";
import { expenseRouter } from "./routes/expense.route.js";

const app = express();
app.use(express.json());

app.use("/auth", authRouter);
app.use("/expense", expenseRouter);

app.use(notFoundMiddleware);
app.use(errorMiddleware);

app.listen(env.PORT, (err) => {
  //   console.log(env);
  if (err) console.error(err);
  else console.log(`SERVER RUNNING ON PORT: ${env.PORT}`);
});
