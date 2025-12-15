import express from "express"
import { Login, Register } from "../controller/Auth.js"

const router = express.Router()
//routes for the user task

router.post("/register", Register)
router.post("/login", Login)


export default router