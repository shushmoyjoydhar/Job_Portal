import { asyncHandler } from "../utils/asyncHandler.js";
import {Company} from "../model/company.model.js"
import { User } from "../model/user.model.js";
import cloudinary from "../utils/cloudinary.js";
import getDataUri from "../utils/datauri.js";

const registerCompany = asyncHandler(async(req,res) =>{
    const {companyName} = req.body
    
    if(!companyName){
        return res.status(400).json({
            message: 'data not sufficient!',
            success: false
        })
    }

    const company = await Company.findOne({companyName})

    if(company){
        return res.status(400).json({
            message: 'Company already exist!',
            success: false
        })
    }

    const createdCompany = await Company.create({
        name: companyName,
        userId: req.user
    })

    return res.status(200).json({
        createdCompany,
        message: 'Company Successfully registered!',
        success: true
    })

})

const getCompany = asyncHandler(async(req,res) =>{

    const companies = await Company.find({userId: req.user})

    if(!companies){
        return res.status(400).json({
            message: ' company not found!',
            success: false,
        })
    }

    return res.status(200).json({
        companies,
        success: true,
    })
})

const getCompanyById = asyncHandler(async(req,res)=>{
    const company = await Company.findById(req.params.id)

    if(!company){
        return res.status(400).json({
            message: ' company not found!',
            success: false,
        })
    }

    return res.status(200).json({
        company,
        success: true,
    })
})

const updateCompany = asyncHandler(async(req,res) =>{
    const {name,description,website,location} = req.body
    const file = req.file
    
    if(!name){
        return res.status(400).json({
            message: 'company name required!',
            success: false
        })
    }

    ///check is name is unique or not


    const updatedCompany = await Company.findByIdAndUpdate(
        req.params.id,
        {
            $set:{
                name: name,
                description: description,
                website: website,
                location: location,
            }
        },
        {new: true}
    )

    if(!updatedCompany){
        return res.status(400).json({
            message: 'something went wrong!',
            success: false
        })
    }

    if(file){
        const fileUri = getDataUri(file);
        const cloudResponse = await cloudinary.uploader.upload(fileUri.content)

        updatedCompany.logo = cloudResponse.secure_url
        await updatedCompany.save()
    }

    console.log(updatedCompany)

    return res.status(200).json({
        updatedCompany,
        message: 'Company updated Successfully',
        success: true
    })

})

export {
    registerCompany,
    updateCompany,
    getCompany,
    getCompanyById,
}