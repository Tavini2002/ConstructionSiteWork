import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import workRoutes from "./routes/workEntryRoutes";

dotenv.config();

const app = express();

app.use(cors());

app.use(express.json());

app.use("/api/work-entries", workRoutes);

mongoose
  .connect(process.env.MONGO_URI!)
  .then(() => {
    app.listen(
      process.env.PORT,
      () =>
        console.log(
          "Backend running"
        )
    );
  });