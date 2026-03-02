import React from 'react'
import { Badge } from './ui/badge'
import { useNavigate } from 'react-router-dom'

const LatestJobCards = ({job}) => {
    const navigate = useNavigate();
    return (
        <div onClick={()=>{navigate(`/description/${job._id}`)}} className='overflow-hidden min-[490px]:w-[230px] min-[1075px]:w-[350px] sm:w-auto p-5 rounded-md shadow-xl bg-white border border-gray-100 cursor-pointer transition-transform duration-300 hover:scale-105'>
            <div>
                <h1 className='font-medium text-lg'>{job?.company?.name}</h1>
                <p className='text-sm text-gray-500'>India</p>
            </div>
            <div>
                <h1 className='font-bold text-lg my-2'>{job?.title.slice(0,20)}{job?.title.length>20?"...":""}</h1>
                <p className='text-sm text-gray-600'>{job?.description.slice(0, 100)}...</p>
            </div>
            <div className='flex flex-wrap items-center gap-2 mt-4'>
                <Badge className={'text-blue-700 font-bold'} variant="ghost">{job?.position} Positions</Badge>
                <Badge className={'text-[#F83002] font-bold'} variant="ghost">{job?.jobType}</Badge>
                <Badge className={'text-[#7209b7] font-bold'} variant="ghost">{job?.salary} LPA</Badge>
            </div>

        </div>
    )
}

export default LatestJobCards