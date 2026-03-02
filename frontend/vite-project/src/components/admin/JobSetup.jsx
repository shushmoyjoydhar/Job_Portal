import React, { useEffect, useState } from 'react'
import Navbar from '../shared/Navbar'
import { Button } from '../ui/button'
import { ArrowLeft, Loader2 } from 'lucide-react'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import axios from 'axios'
import { toast } from 'sonner'
import { useNavigate, useParams } from 'react-router'
import { useSelector } from 'react-redux'
import useGetJobById from '@/hooks/useGetJobById.jsx'

const JobSetup = () => {
    const params = useParams()
    useGetJobById(params.id)

    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const { companies } = useSelector(store => store.companySlice);
    const [companyName, setCompanyName] = useState("");

    const [input, setInput] = useState({
        title: "",
        description: "",
        requirements: "",
        salary: "",
        location: "",
        jobType: "",
        experienceLevel: "",
        position: 0,
    })

    const { singleJob } = useSelector(store => store.jobSlice);


    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    };

    const submitHandler = async (e) => {
        e.preventDefault()
        try {
            setLoading(true);
            const res = await axios.post(`http://localhost:3000/api/v1/job/admin/update/${params.id}`, input, {
                headers: {
                    'Content-Type': 'application/json'
                },
                withCredentials: true
            })


            if (res.data.success) {
                toast.success(res.data.message);
                navigate("/admin/jobs");
            }

        } catch (error) {
            console.log(error)
            toast.error(error.response.data.message)
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        setInput({
            title: singleJob?.title || "",
            description: singleJob?.description || "",
            requirements: singleJob?.requirements || "",
            location: singleJob?.location || "",
            position: singleJob?.position || 0,
            experienceLevel: singleJob?.experienceLevel || "",
            jobType: singleJob?.jobType || "",
            salary: singleJob?.salary || "",
        })


        const selectedCompany = companies.find((item) => { return (item._id == singleJob?.company || "") });
        console.log(companies)
        setCompanyName(selectedCompany?.name || "");

    }, [singleJob])

    return (
        <div>
            <Navbar />
            <div className='flex items-center justify-center w-screen my-5'>

                <form onSubmit={submitHandler} className='p-8 max-w-4xl border border-gray-200 shadow-lg rounded-md'>
                    <div className='flex items-center gap-10 p-5'>
                        <Button onClick={() => navigate("/admin/jobs")} variant="outline" className="flex items-center gap-2 text-gray-500 font-semibold">
                            <ArrowLeft />
                            <span>Back</span>
                        </Button>
                        <h1 className='font-bold text-xl'>Job Setup</h1>
                    </div>
                    <div className='flex-col min-[600px]:grid min-[600px]:grid-cols-2 min-[600px]:gap-4'>
                        <div className='ml-4 w-[85%] my-2'>
                            <Label>Title</Label>
                            <Input
                                type="text"
                                name="title"
                                value={input.title}
                                onChange={changeEventHandler}
                                className="focus-visible:ring-offset-0 focus-visible:ring-0 my-1"
                            />
                        </div>
                        <div className='ml-4 w-[85%] my-2'>
                            <Label>Description</Label>
                            <Input
                                type="text"
                                name="description"
                                value={input.description}
                                onChange={changeEventHandler}
                                className="focus-visible:ring-offset-0 focus-visible:ring-0 my-1"
                            />
                        </div>
                        <div className='ml-4 w-[85%] my-2'>
                            <Label>Requirements</Label>
                            <Input
                                type="text"
                                name="requirements"
                                value={input.requirements}
                                onChange={changeEventHandler}
                                className="focus-visible:ring-offset-0 focus-visible:ring-0 my-1"
                            />
                        </div>
                        <div className='ml-4 w-[85%] my-2'>
                            <Label>Salary</Label>
                            <Input
                                type="text"
                                name="salary"
                                value={input.salary}
                                onChange={changeEventHandler}
                                className="focus-visible:ring-offset-0 focus-visible:ring-0 my-1"
                            />
                        </div>
                        <div className='ml-4 w-[85%] my-2'>
                            <Label>Location</Label>
                            <Input
                                type="text"
                                name="location"
                                value={input.location}
                                onChange={changeEventHandler}
                                className="focus-visible:ring-offset-0 focus-visible:ring-0 my-1"
                            />
                        </div>
                        <div className='ml-4 w-[85%] my-2'>
                            <Label>Job Type</Label>
                            <Input
                                type="text"
                                name="jobType"
                                value={input.jobType}
                                onChange={changeEventHandler}
                                className="focus-visible:ring-offset-0 focus-visible:ring-0 my-1"
                            />
                        </div>
                        <div className='ml-4 w-[85%] my-2'>
                            <Label>Experience Level</Label>
                            <Input
                                type="text"
                                name="experienceLevel"
                                value={input.experienceLevel}
                                onChange={changeEventHandler}
                                className="focus-visible:ring-offset-0 focus-visible:ring-0 my-1"
                            />
                        </div>
                        <div className='ml-4 w-[85%] my-2'>
                            <Label>No of Postion</Label>
                            <Input
                                type="number"
                                name="position"
                                value={input.position}
                                onChange={changeEventHandler}
                                className="focus-visible:ring-offset-0 focus-visible:ring-0 my-1"
                            />
                        </div>
                        <div className="grid w-full items-center gap-1.5 my-2">
                            <Label>Company Name</Label>
                            <div className="flex h-10 w-full rounded-md border border-input bg-gray-50 px-3 py-2 text-sm text-gray-500 cursor-not-allowed my-1">
                                {companyName}
                            </div>
                        </div>
                    </div>
                    {
                        loading ? <Button className="w-full my-4"> <Loader2 className='mr-2 h-4 w-4 animate-spin' /> Please wait </Button> : <Button type="submit" className="w-full my-4">Update Job</Button>
                    }
                    {
                        companies.length === 0 && <p className='text-xs text-red-600 font-bold text-center my-3'>*Please register a company first, before posting a jobs</p>
                    }
                </form>
            </div>
        </div>
    )
}

export default JobSetup