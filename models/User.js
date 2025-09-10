import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true, select: false },
  role: { type: String, enum: ["user", "head", "admin"], default: "user" },

  // Optional profile info
  avatar: { type: String, default: "" }, // Profile picture URL
  bio: { type: String, default: "" },    // Short bio

  // Villages
  // Normal users: villages they joined
  // Head users: villages they manage (same field can store multiple)
  villages: [{ type: mongoose.Schema.Types.ObjectId, ref: "Village" }],

  // Queries raised by user
  queries: [{ type: mongoose.Schema.Types.ObjectId, ref: "Query" }],

  // Queries liked and disliked by user
  likedQueries: [{ type: mongoose.Schema.Types.ObjectId, ref: "Query" }],
  dislikedQueries: [{ type: mongoose.Schema.Types.ObjectId, ref: "Query" }],

  // Comments made by user
  comments: [{ type: mongoose.Schema.Types.ObjectId, ref: "Comment" }],
}, { timestamps: true });

// Hash password before saving
userSchema.pre("save", async function(next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare password
userSchema.methods.matchPassword = function(enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

export default mongoose.model("User", userSchema);
