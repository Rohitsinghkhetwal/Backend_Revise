

import express from "express"
import { createTask, deleteTask, getAlltask } from "../controller/TaskController.js"
import checkAuth from "../Middleware/authMiddleware.js"

//routes for the task 
const router = express.Router()

router.post("/add-task", checkAuth, createTask)
router.delete("/delete/:id", checkAuth,deleteTask)
router.get("/get-all", checkAuth, getAlltask)


export default router