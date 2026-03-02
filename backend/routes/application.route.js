import express from 'express'
import auth from '../middlewares/auth.middleware.js'
import { applyJob, getApplicant, getAppliedJobs, updateStatus } from '../controllers/application.controller.js'

const Router = express.Router()

//Routes

Router.route("/apply/:id").post(auth,applyJob)
Router.route("/:id/applicant").get(auth,getApplicant)
Router.route("/get").get(auth,getAppliedJobs)
Router.route("/status/:id/update").post(auth,updateStatus)

export default Router