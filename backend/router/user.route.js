import express from "express"
import { register, login, logout, updateProfile } from "../controllers/user.controller.js"
import isAuthenticated from "../middlewares/auth.middleware.js"

const router = express.Router()

// Authentication routes
router.route("/register").post(register)
router.route("/login").post(login)
router.route("/logout").get(isAuthenticated,logout)

// Profile routes
router.route("/profile/update").put(isAuthenticated,updateProfile)

export default router