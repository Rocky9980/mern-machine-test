const express = require("express");
const router = express.Router();

const { createAgent, getAgents } = require("../controllers/agentController");


router.post("/", createAgent);
router.get("/", getAgents);


module.exports = router;
const Task = require("../models/Task");

router.get("/:id/tasks", async (req, res) => {
  try {
    const tasks = await Task.find({ agentId: req.params.id });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

