import express from "express";
import cors from "cors";

import contactRoutes from "./src/Routes/contact.routes";
import newLetterRoutes from "./src/Routes/newsletter.routes";
import dotenv from "dotenv";
dotenv.config();

const app = express();

app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

app.use("/api/contact", contactRoutes);
app.use("/api/newsLetter", newLetterRoutes);

export default app;
