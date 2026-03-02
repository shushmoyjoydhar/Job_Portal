import express from 'express'
import auth from '../middlewares/auth.middleware.js'
import { getAdminJobs, getAllJobs, getJobById, postJob, updateJob } from '../controllers/job.controller.js'


const Router = express.Router()

//Routes

Router.route("/post").post(auth,postJob)
Router.route("/get").post(auth,getAllJobs)
Router.route("/get/:id").post(getJobById)
Router.route("/getadminjobs").post(auth,getAdminJobs)
Router.route("/admin/update/:id").post(auth,updateJob)


export default Router