import express from 'express'
import { loginUser,
     logoutUser,
      registerUser,
       updateProfile
     } from '../controllers/user.controller.js'
import auth from '../middlewares/auth.middleware.js'
import { singleUpload } from '../middlewares/multer.js'

const Router = express.Router()

//Routes

Router.route("/register").post(singleUpload,registerUser)
Router.route("/login").post(loginUser)
Router.route("/logout").post(logoutUser)
Router.route("/update").post(auth,singleUpload,updateProfile)

export default Router