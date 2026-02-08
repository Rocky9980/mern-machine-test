const fs = require("fs");
const csv = require("csv-parser");
const Agent = require("../models/Agent");
const Task = require("../models/Task");

exports.processCSV = async (req, res) => {
  try {
    const rows = [];

    fs.createReadStream(req.file.path)
      .pipe(csv())
      .on("data", (data) => rows.push(data))
      .on("end", async () => {
        const agents = await Agent.find();

        if (agents.length === 0) {
          return res.status(400).json({ message: "No agents found" });
        }

        let index = 0;
        const savedTasks = [];

        for (let row of rows) {
          const agent = agents[index];

          const task = await Task.create({
            firstName: row.FirstName,
            phone: row.Phone,
            notes: row.Notes,
            agentId: agent._id
          });

          savedTasks.push(task);

          index = (index + 1) % agents.length;
        }

        res.json({
          message: "CSV processed and tasks saved successfully",
          totalTasks: savedTasks.length
        });
      });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
