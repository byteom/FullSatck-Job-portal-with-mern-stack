import express from "express"
import { postJob, getAllJobs, getJobById, getJobByIdForCompany } from "../controllers/job.controller.js"
import { isAuthenticated } from "../middlewares/auth.middleware.js"
const router = express.Router()


router.route("/post-job").post(isAuthenticated,postJob)
router.route("/get-all-jobs").get(getAllJobs)
router.route("/get-job-by-id/:id").get(isAuthenticated,getJobById)
router.route("/get-job-by-id-for-company/:id").get(isAuthenticated,getJobByIdForCompany)

export default router;