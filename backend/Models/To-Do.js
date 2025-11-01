const mongoose = require("mongoose");

const ToDoSchema = new mongoose.Schema({
     task: String
})

const ToDoModel = mongoose.model("ToDo", ToDoSchema);
module.exports = ToDoModel;