import mongoose, { Schema, models, model } from "mongoose";

export interface IBlog {
  _id: mongoose.Types.ObjectId;
  title: string;
  description: string;
  content: string;
  author: string;
  published: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const BlogSchema = new Schema<IBlog>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    author: {
      type: String,
      required: true,
      default: "Staff Writer",
      trim: true,
    },
    published: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

export const Blog = models.Blog || model<IBlog>("Blog", BlogSchema);
