import React, { useEffect, useState } from 'react'
import Navbar from './shared/Navbar'
import FilterCard from './FilterCard'
import Job from './Job.jsx';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@radix-ui/react-popover';


const Jobs = () => {

    const { allJobs, searchedQuery } = useSelector(store => store.jobSlice);
    const [filterJobs, setFilterJobs] = useState(allJobs);
    const [filter, setFilter] = useState(false);


    useEffect(() => {
        if (searchedQuery) {
            const filteredJobs = allJobs.filter((job) => {
                return job.title.toLowerCase().includes(searchedQuery) ||
                    job.description.toLowerCase().includes(searchedQuery) ||
                    job.location.toLowerCase().includes(searchedQuery);
            })
            setFilterJobs(filteredJobs);
        }
        else {
            setFilterJobs(allJobs);
        }
    }, [allJobs, searchedQuery])

    return (
        <div>
            <Navbar />
            <div className='max-w-7xl mx-auto my-5'>
                <div className='flex gap-5'>
                    <div className='w-[30%] abs max-[750px]:hidden '>
                        <FilterCard />
                    </div>
                    <div className='flex-col'>
                        <div className='min-[750px]:hidden'>
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button className="mb-2">Filter</Button>
                                </PopoverTrigger>
                                <PopoverContent className='sticky z-[10] w-[200px] h-screen bg-white border border-gray-300 rounded mt-[-1px] '>
                                    <div>
                                        <FilterCard></FilterCard>
                                    </div>
                                </PopoverContent>
                            </Popover>
                        </div>
                        {
                            filterJobs.length <= 0 ? <div className='ml-2'><span>Job Available</span></div> : (
                                <div>
                                    <div className='flex-1 h-[75vh] overflow-y-auto pb-5'>
                                        <div className='grid min-[550px]:grid-cols-2 min-[1000px]:grid-cols-3 gap-4 overflow-hidden'>
                                            {
                                                filterJobs.map((job) => (
                                                    <motion.div
                                                        initial={{ opacity: 0, x: 100 }}
                                                        animate={{ opacity: 1, x: 0 }}
                                                        exit={{ opacity: 0, x: -100 }}
                                                        transition={{ duration: 0.3 }}
                                                        key={job?._id}>
                                                        <Job job={job}></Job>
                                                    </motion.div>
                                                ))
                                            }
                                        </div>
                                    </div>
                                </div>
                            )
                        }
                    </div>
                </div>
            </div>


        </div>
    )
}

export default Jobs