import { asyncHandler } from "../utils/asyncHandler.js";
import { Job } from "../model/job.model.js";
import { Application } from "../model/application.model.js";

const applyJob = asyncHandler(async(req,res)=>{
    const jobId = req.params.id
    const userId = req.user

    if(!jobId){
        return res.status(400).json({
            message: 'job id required',
            success: false
        })
    }

    const exsitingApplication = await Application.findOne({job: jobId,applicant:userId})

    if(exsitingApplication){
        return res.status(400).json({
            message: 'already appply',
            success: false
        })
    }
    
    const job = await Job.findById(jobId)

    if(!job){
        return res.status(400).json({
            message: 'no any job',
            success: false
        })
    }
    const newApplication = await Application.create({
        job: jobId,
        applicant: userId,
    })

    job.applications.push(newApplication._id)
    await job.save()

    return res.status(200).json({
        message: 'job apply successfully ',
        success: true
    })

})

const getAppliedJobs = asyncHandler(async(req,res)=>{
    const userId = req.user
    const appliedJobs = await Application.find({applicant: userId}).sort({createdAt: -1}).populate({
        path: 'job',
        options: {sort:{createdAt:-1}},
        populate: {
            path: 'company',
            options: {sort:{createdAt: -1}}
        }
    })

    if(!appliedJobs){
        return res.status(400).json({
            message: 'no applicant',
            success: false
        })
    }

    return res.status(200).json({
        appliedJobs,
        message: 'search result',
        success: true
    })

})


const getApplicant = asyncHandler(async(req,res)=>{
    const jobId = req.params.id
    const job = await Job.findById(jobId)
    
    if(!job){
        return res.status(400).json({
            message: 'no such job available',
            success: false
        })
    }

    const applicants = await job.populate({
        path: 'applications',
        options: {sort:{createdAt:-1}},
        populate:{
            path: 'applicant',
            options: {sort:{createdAt:-1}},
        }

    })

    return res.status(200).json({

        applicants,
        message: 'searched result',
        success: true
    })

})

const updateStatus = asyncHandler(async(req,res)=>{
    const applicationId = req.params.id
    const {status} = req.body

    const selectedApplicant = await Application.findById(applicationId)

    if(!selectedApplicant){
        return res.status(400).json({
            message: 'no such applicant available',
            success: false
        })
    }
    

    if(!status){
        return res.status(400).json({
            message: 'no request for update',
            success: false
        })
    }

    selectedApplicant.status = status.toLowerCase();
    await selectedApplicant.save()

    return res.status(200).json({
        status,
        message: 'status updated',
        success: true
    })

})

export {
    applyJob,
    getAppliedJobs,
    getApplicant,
    updateStatus,
}