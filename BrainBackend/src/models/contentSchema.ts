import mongoose, { Schema, Types } from "mongoose";

const contentTypes = ['image', 'video', 'article', 'audio' , "youtube" , "twitter"]; // Extend as needed

const contentSchema = new Schema({
  link: { type: String, required: true },
  type: { type: String, enum: contentTypes, required: true },
  title: { type: String, required: true },
  tags: [{ type: Types.ObjectId, ref: 'Tag' }],
  userId: { type: Types.ObjectId, ref: 'User', required: true },
});

// Optional: Create and export the model
export const ContentModel = mongoose.model("Content", contentSchema);
