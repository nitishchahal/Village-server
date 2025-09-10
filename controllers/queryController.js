
import Query from "../models/Query.js";
import Comment from "../models/Comment.js";
import Reaction from "../models/Reaction.js";

export const createQuery = async (req, res) => {
  try {
    const { title, description, villageId } = req.body;
    const q = await Query.create({ title, description, village: villageId, user: req.user._id });
    res.status(201).json(q);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

export const getVillageQueries = async (req, res) => {
  try {
    const { villageId } = req.params;
    const queries = await Query.find({ village: villageId }).sort("-createdAt")
      .populate("user", "name")
      .lean();
    res.json(queries);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

export const addComment = async (req, res) => {
  try {
    const { id } = req.params;
    const { text } = req.body;
    const c = await Comment.create({ query: id, user: req.user._id, text });
    res.status(201).json(c);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

export const reactOnQuery = async (req, res) => {
  try {
    const { id } = req.params;
    const { type } = req.body; // like/dislike
    const r = await Reaction.findOneAndUpdate(
      { query: id, user: req.user._id },
      { type },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    res.json(r);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

export const getComments = async (req, res) => {
  try {
    const { id } = req.params;
    const comments = await Comment.find({ query: id }).sort("createdAt").populate("user", "name");
    res.json(comments);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};
