import express from "express";
import {
  registerCompany,
  getCompany,
  getCompanyById,
  updateCompany,
} from "../controllers/company.controller.js"
import isAuthenticated from "../middlewares/auth.middleware.js";



const router = express.Router()

router.route('/register').post(isAuthenticated,registerCompany)
router.route('/getall').get(isAuthenticated,getCompany)
router.route('/get/:id').get(isAuthenticated,getCompanyById)
router.route('/update/:id').put(isAuthenticated,updateCompany)



export default router


