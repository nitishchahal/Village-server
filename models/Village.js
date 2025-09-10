import mongoose from "mongoose";

const villageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    population: { type: Number, required: true },
    location: { type: String, required: true },
    head: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    inviteCode: { type: String, unique: true, sparse: true },

    // ✅ New field: store users who joined this village
    members: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model("Village", villageSchema);
