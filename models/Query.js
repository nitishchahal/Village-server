
import mongoose from "mongoose";

const querySchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  village: { type: mongoose.Schema.Types.ObjectId, ref: "Village", required: true },
  title: { type: String, required: true },
  description: { type: String, default: "" }
}, { timestamps: true });

export default mongoose.model("Query", querySchema);
