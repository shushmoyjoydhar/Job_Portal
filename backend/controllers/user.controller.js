import { asyncHandler } from "../utils/asyncHandler.js";
import {User}  from "../model/user.model.js" ;
import bcrypt from "bcryptjs" ;
import jwt from "jsonwebtoken" ;
import getDataUri from "../utils/datauri.js";
import cloudinary from "../utils/cloudinary.js";

const registerUser = asyncHandler(async (req,res)=>{
    const {fullname,email,password,phoneNumber,role} = req.body
    const file = req.file

    let profilePhoto = null
    let profilePhotoCloudinaryId = null


    if(file){
        const fileUri = getDataUri(file);
        const cloudResponse = await cloudinary.uploader.upload(fileUri.content);

        profilePhoto = cloudResponse.secure_url
        profilePhotoCloudinaryId = cloudResponse.public_id

    }
    
    if(!fullname || !email || !password || !phoneNumber || !role){
        return res.status(400).json({
            message: 'Data not filled',
            success: false,
        })
    }

    const exsitUser = await User.findOne({email});
    if(exsitUser){
        return res.status(400).json({
            message: 'User already exist',
            success: false,
        })
    }

    const hashPassword = await bcrypt.hash(password,10);

    const user = await User.create({
        fullname,
        email,
        password: hashPassword,
        phoneNumber,
        role,
        profile:{
            profilePhoto,
            profilePhotoCloudinaryId,
        }
    })

    const resUser = await User.findById(user._id).select("-password")

    return res.status(200).json({resUser,message: 'Register successfully',success: true})
    
})

const loginUser = asyncHandler(async (req,res)=>{
    const {email,password,role} = req.body
    if(!email || !password || !role){
        return res.status(400).json({
            message: 'Data not sufficient',
            success:false,
        })
    }

    const user = await User.findOne({email})

    if(!user){
        return res.status(400).json({
            message: 'Email or Password or Role invalid !',
            success: false,
        })
    }

    if(user.role != role){
        return res.status(400).json({
            message: 'Email or Password or Role invalid !',
            success: false,
        })
    }
    
    const isPasswordCorrect = await bcrypt.compare(password,user.password)
    if(!isPasswordCorrect){
        return res.status(400).json({
           message: 'Email or Password invalid !',
           success: false,
        })
    }
    
    const tokendata = {
        userId: user._id,
    }

    const token = jwt.sign(tokendata,process.env.SECRETE_KEY,{expiresIn: '1d'})

    const option ={
        httpOnly: true,
        secure: true,
        sameSite: true,
        maxAge: 1*24*60*60*1000,
    }
    
    const resUser = await User.findOne({email}).select("-password")
    

    return res.status(200)
    .cookie("token",token,option)
    .json({resUser,message: 'Login successfully',success: true})

})

const logoutUser = asyncHandler(async (req,res)=>{
    const option ={
        httpOnly: true,
        secure: true,
        sameSite: true,
    }

    return res.status(200).clearCookie("token",option).json({
        message: 'Logout successfully',
        success:true,
    })
})

const updateProfile = asyncHandler(async(req,res) =>{
    const {fullname,email,phoneNumber,bio,skills} = req.body

    const file = req.file;

    const user = await User.findById(req.user).select("-password")

    // cloudinary ayega idhar
    let cloudResponse = null
    if(file){
        const fileUri = getDataUri(file);
        if(user.profile.resumeCloudinaryId) await cloudinary.uploader.destroy(user?.profile?.resumeCloudinaryId)
        cloudResponse = await cloudinary.uploader.upload(fileUri.content);
    }

    if(skills){
        const skillsArray = skills.split(",")
        user.profile.skills = skillsArray
    }

    if(fullname) user.fullname = fullname
    if(email) user.email = email
    if(phoneNumber) user.phoneNumber = phoneNumber
    if(bio) user.profile.bio = bio

    
    if(cloudResponse){
        user.profile.resume = cloudResponse.secure_url // save the cloudinary url
        user.profile.resumeCloudinaryId = cloudResponse.public_id
        user.profile.resumeOriginalName = file.originalname // Save the original file name
    }

    await user.save()

    const resUser = await User.findById(req.user).select("-password")

    return res.status(200).json({
        resUser,
        message: "updated successfully",
        success: true
    })
})


export {
    registerUser,
    loginUser,
    logoutUser,
    updateProfile,
}