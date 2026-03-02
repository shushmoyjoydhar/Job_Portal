import { Company } from "../model/company.model.js";
import { Job } from "../model/job.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const postJob = asyncHandler(async(req,res) =>{
    const {title,description,requirements,salary,location, jobType,experienceLevel,position,companyId} = req.body

    console.log(title,description,requirements,salary,location, jobType,experienceLevel,position,companyId)
    
    if(!title || !description || !requirements || !salary || ! location || !jobType || !experienceLevel || !position || !companyId){
        return res.status(400).json({
            message: 'Data not sufficient!',
            success: false,
        })
    }

    const createdJob = await Job.create({
        title,
        description,
        requirements: requirements.split(","),
        salary,
        location,
        jobType,
        experienceLevel,
        position,
        company: companyId,
        created_by: req.user,
    })

    if(!createdJob){
        return res.status(400).json({
            message: 'Something went wrong',
            success: false,
        })
    }

    return res.status(200).json({
        createdJob,
        message: "Job created successfully!",
        success: true,
    })
})


const getAllJobs = asyncHandler(async(req,res)=>{
    const keyword = req.query.keyword || ""
    const query = {
        $or:[
            {title:{$regex:keyword, $options: "i"}},
            {description:{$regex:keyword, $options: "i"}}
        ]
    }

    const jobs = await Job.find(query).populate({
        path: "company"
    }).sort({createdAt: -1})

    if(!jobs){
        return res.status(400).json({
            jobs,
            message: "no job found!",
            success: false,
        })
    }

    return res.status(200).json({
        jobs,
        message: "search result",
        success: true,
    })
})

const getJobById = asyncHandler(async(req,res)=>{
    const jobId = req.params.id
    const job = await Job.findById(jobId).populate({
            path:"applications"
        });

    if(!job){
        return res.status(400).json({
            job,
            message: "job not found!",
            success: false,
        })
    }

    return res.status(200).json({
        job,
        message: "search result",
        success: true,
    })
})


const getAdminJobs = asyncHandler(async(req,res)=>{
    const adminId = req.user
    const jobs = await Job.find({created_by: adminId}).populate({
            path:'company',
            createdAt:-1,
        });

    if(!jobs){
        return res.status(400).json({
            jobs,
            message: "job not found!",
            success: false,
        })
    }

    return res.status(200).json({
        jobs,
        message: 'search result',
        success: true
    })
})

const updateJob = asyncHandler(async(req,res) =>{
    const {title,description,requirements,salary,location,jobType,experienceLevel,position,companyId} = req.body
    
    console.log("hi");

    const updatedJob = await Job.findByIdAndUpdate(
        req.params.id,
        {
            $set:{
                title,
                description,
                requirements,
                salary,
                location,
                jobType,
                experienceLevel,
                position,
                company: companyId
            }
        },
        {new: true}
    )

    if(!updatedJob){
        return res.status(400).json({
            message: 'Something went wrong!',
            success: false
        })
    }


    return res.status(200).json({
        updatedJob,
        message: 'Job updated Successfully',
        success: true
    })

})

export {
    postJob,
    getAllJobs,
    getJobById,
    getAdminJobs,
    updateJob
}