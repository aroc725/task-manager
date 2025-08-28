const cors = require("cors");
const express = require("express");
const app = express();
const port = 3001;

let tasks = [];

app.use(cors());
app.use(express.json());

app.get("/api/tasks", (req, res) => {
    res.json(tasks);
});

app.post("/api/tasks", (req, res) => {
  const taskText = req.body.text;

  let largestId = 0;
  let ids = [];
  if (tasks.length > 0) {
    ids = tasks.map(task => task.id);
  }
  if (ids.length > 0) {
    largestId = Math.max(...ids);
    if (!largestId || largestId == null) {
      largestId = 0;
    }
  }

  const newTask = { id: largestId + 1, text: taskText, completed: false };
  tasks.push(newTask);

  res.json(newTask);
});

app.delete("/api/tasks/:id", (req, res) => {
  const taskId = parseInt(req.params.id);
  const task = tasks.find(task => task.id === taskId);
  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }

  tasks = tasks.filter(task => task.id != taskId);

  res.json(tasks);
});

app.put("/api/tasks/:id", (req, res) => {
  const taskId = parseInt(req.params.id);
  const { completed } = req.body;
  
  const task = tasks.find(task => task.id === taskId);
  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }

  task.completed = completed;
  res.json(task);
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
