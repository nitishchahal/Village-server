
import mongoose from "mongoose";

const reactionSchema = new mongoose.Schema({
  query: { type: mongoose.Schema.Types.ObjectId, ref: "Query", required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  type: { type: String, enum: ["like", "dislike"], required: true }
}, { timestamps: true });

reactionSchema.index({ query: 1, user: 1 }, { unique: true });

export default mongoose.model("Reaction", reactionSchema);
