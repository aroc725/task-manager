const cors = require("cors");
const express = require("express");
const mongoose = require("mongoose");
const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect("mongodb://localhost:27017/myapp", {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));

// Define a schema
const TaskSchema = new mongoose.Schema({
  taskId: Number,
  text: String,
  completed: Boolean
});

const Task = mongoose.model("Task", TaskSchema);

app.get("/api/tasks", async (req, res) => {
    const tasks = await Task.find();
    res.json(tasks);
});

app.post("/api/tasks", async (req, res) => {
  const taskText = req.body.text;

  let largestId = 0;
  let ids = [];
  const tasks = await Task.find();
  if (tasks.length > 0) {
    ids = tasks.map(task => task.taskId);
  }
  if (ids.length > 0) {
    largestId = Math.max(...ids);
    if (!largestId || largestId == null) {
      largestId = 0;
    }
  }

  const newTask = new Task({ taskId: largestId + 1, text: taskText, completed: false });
  await newTask.save();

  res.json(newTask);
});

app.delete("/api/tasks/:id", async (req, res) => {
  console.log("app.delete: req.params.id = " + req.params.id);

  try {
    const deletedTask = await Task.findOneAndDelete(req.params.id);
    if (!deletedTask) {
      return res.status(404).json({ error: "Task not found" });
    }

    res.status(200).json({ message: "Task successfully deleted" });
  } catch (err) {
    res.status(500).json({ error: "Internal Server Error" });
    console.error("Error deleting task:", err);
  }
});

app.put("/api/tasks/:id", async (req, res) => {
  console.log("app.put: req.params.id =" + req.params.id);
  const { completed } = req.body;

  try {
    const updatedTask = await Task.findOneAndUpdate({ _id: req.params.id }, { completed: completed }, { new: true });
    res.json(updatedTask);
  } catch (err) {
    res.status(500).json({ error: "Internal Server Error" });
    console.error("Error updating task:", err);
  }
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
