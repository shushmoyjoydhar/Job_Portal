import React from 'react'
import { Button } from './ui/button'
import { Bookmark } from 'lucide-react'
import { Avatar, AvatarImage } from './ui/avatar'
import { Badge } from './ui/badge'
import { Link, useNavigate } from 'react-router-dom'
import { daysAgoFunction, getTimeLabel } from '@/utils/timeCalculate'
import { AvatarFallback } from '@radix-ui/react-avatar'

const Job = ({ job }) => {
    const navigate = useNavigate();
    const time = daysAgoFunction(job?.createdAt)


    return (
        <div className='h-[100%] p-5 rounded-md shadow-xl bg-white border border-gray-100 transition-transform duration-300 hover:scale-105 cursor-pointer'>
            <div className='flex items-center justify-between'>
                <p className='text-sm text-gray-500'>{getTimeLabel(time)}</p>
                <Button variant="outline" className="rounded-full" size="icon"><Bookmark /></Button>
            </div>

            <div className='flex items-center gap-2 my-2'>
                <Button className="p-6 bg-gray-100" variant="outline" size="icon">
                    <Avatar className="overflow-hidden flex items-center justify-center">
                        <AvatarImage src={job?.company.logo} />
                        <AvatarFallback className=' text-2xl'>{job?.company.name[0].toUpperCase()}</AvatarFallback>
                    </Avatar>
                </Button>
                <div>
                    <h1 className='font-medium text-lg'>{job?.company?.name}</h1>
                    <p className='text-sm text-gray-500'>India</p>
                </div>
            </div>

            <div>
                <h1 className='font-bold text-lg my-2'>{job?.title.slice(0,20)}{(job?.title.length)>20?"...":""}</h1>
                <p className='text-sm text-gray-600'>{job?.description.slice(0,100)}{(job?.description.length)>100?"...":""}</p>
            </div>
            <div className='flex flex-wrap items-center gap-2 mt-4'>
                <Badge className={'text-blue-700 font-bold'} variant="ghost">{job?.position} Positions</Badge>
                <Badge className={'text-[#F83002] font-bold'} variant="ghost">{job?.jobType}</Badge>
                <Badge className={'text-[#7209b7] font-bold'} variant="ghost">{job?.salary}LPA</Badge>
            </div>
            <div className='flex items-center gap-4 mt-4 '>
                <Button variant="outline"><Link to={`/description/${job._id}`}>Details</Link></Button>
                <Button className="bg-[#7209b7]">Save For Later</Button>
            </div>
        </div>
    )
}

export default Job