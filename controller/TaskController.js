import Task from "../Models/Task.js"

// Controller for the creating the task 

const createTask = async(req, res) => {
   try {
    const { title, description, dateTime, deadline, priority } = req.body;

    if (!title || !dateTime || !deadline)
      return res.status(400).json({ message: "Required fields missing" });

    const task = await Task.create({
      title,
      description,
      dateTime,
      deadline,
      priority,
      user: req.userId,
    });

    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }


}

// We are taking the task from the params
//controller for deleting the task

const deleteTask = async(req, res) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      user: req.userId,
    });

    if (!task)
      return res.status(404).json({ message: "Task not found" });

    res.json({ message: "Task deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }

}

//controller for getting all the task

const getAlltask = async(req, res) => {
  try {
    const tasks = await Task.find({ user: req.userId }).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }

}


export { createTask, deleteTask, getAlltask}