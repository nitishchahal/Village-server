
import User from "../models/User.js";
import Village from "../models/Village.js";

export const listUsers = async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
};

export const deleteUser = async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "User deleted" });
};

export const listVillages = async (req, res) => {
  const villages = await Village.find().populate("head", "name email");
  res.json(villages);
};
