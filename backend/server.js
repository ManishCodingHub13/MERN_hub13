const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const ToDoModel = require("./Models/To-Do");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb+srv://manishdarshan2013:Manish_legend13@cluster0.imjfxds.mongodb.net/test");

app.get("/get", (req, res) => {
     ToDoModel.find()
     .then(result => res.json(result))
     .catch(err => res.json(err));
})

app.post("/add", (req, res) => {
     const task = req.body.task;
     ToDoModel.create({
          task: task
     }).then(result => res.json(result))
     .catch(err => res.json(err));
});

app.delete("/delete/:id", async (req, res) => {
     try {
         const { id } = req.params;
         const deleted = await ToDoModel.findByIdAndDelete(id);
         if (!deleted) return res.status(404).json({ message: "ToDo not found" });
         res.json({ message: "ToDo deleted successfully", id });
     } catch (err) {
          res.status(500).json({ error: err.message });
     }
})

app.listen(5000, () => {
  console.log("Server is running on port 5000");
});