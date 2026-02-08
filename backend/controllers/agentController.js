const Agent = require("../models/Agent");
const bcrypt = require("bcryptjs");

exports.createAgent = async (req, res) => {
  try {
    const { name, email, mobile, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const agent = await Agent.create({
      name,
      email,
      mobile,
      password: hashedPassword
    });

    res.status(201).json(agent);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
exports.getAgents = async (req, res) => {
  try {
    const agents = await Agent.find().select("-password");
    res.json(agents);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

