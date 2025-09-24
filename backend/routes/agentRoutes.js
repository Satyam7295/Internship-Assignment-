import express from "express";
import Agent from "../models/Agent.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// Add Agent (protected route)
router.post("/", protect, async (req, res) => {
  const { name, email, mobile, password } = req.body;

  try {
    const agentExists = await Agent.findOne({ email });
    if (agentExists) return res.status(400).json({ message: "Agent already exists" });

    const agent = await Agent.create({ name, email, mobile, password });
    res.status(201).json(agent);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

export default router;
