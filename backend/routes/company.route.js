import express from 'express'
import auth from '../middlewares/auth.middleware.js'
import { getCompany, getCompanyById, registerCompany, updateCompany } from '../controllers/company.controller.js'
import { singleUpload } from '../middlewares/multer.js'

const Router = express.Router()

//Routes

Router.route("/register").post(auth,registerCompany)
Router.route("/update/:id").post(auth,singleUpload,updateCompany)
Router.route("/get").post(auth,getCompany)
Router.route("/get/:id").post(auth,getCompanyById)

export default Router