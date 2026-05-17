import mongoose, { Schema } from "mongoose";

interface IContact extends Document {
  email: string;
}

const NewsLetterSchema = new Schema<IContact>(
  {
    email: { type: String, required: true },
  },
  { timestamps: true },
);

export const NewsLetterModel = mongoose.model<IContact>(
  "Newsletter",
  NewsLetterSchema,
);
