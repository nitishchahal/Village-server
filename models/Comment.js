
import mongoose from "mongoose";

const commentSchema = new mongoose.Schema({
  query: { type: mongoose.Schema.Types.ObjectId, ref: "Query", required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  text: { type: String, required: true }
}, { timestamps: true });

export default mongoose.model("Comment", commentSchema);
