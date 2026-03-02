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
import useGetCompanyById from '@/hooks/useGetCompanyById'

const CompanySetup = () => {
    const params = useParams()
    useGetCompanyById(params.id)

    const navigate = useNavigate()
    const [loading, setLoading] = useState(false);

    const [input,setInput] = useState({
        name: "",
        description: "",
        location: "",
        website: "",
        file: null,  
    })

    const {singleCompany} = useSelector(store=>store.companySlice)


    const changeEventHandler = (e)=>{
        setInput({...input,[e.target.name] : e.target.value})
    }
    const changeFileHandler = (e)=>{
        const file = e.target.files?.[0]
        setInput({ ...input, file })
    }

    const submitHandler = async(e)=>{
        e.preventDefault()

        const formData = new FormData();
        formData.append("name",input.name)
        formData.append('location',input.location)
        formData.append('website',input.website)
        formData.append('description',input.description)

        if(input.file){
            formData.append('file',input.file)
        }

        try {
            setLoading(true);
            const res = await axios.post(`http://localhost:3000/api/v1/company/update/${params.id}`,formData,{
                headers:{
                    'Content-Type': 'multipart/form-data'
                },
                withCredentials: true
            })


            if(res.data.success){
                toast.success(res.data.message);
                navigate("/admin/companies");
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
            name: singleCompany?.name || "",
            description: singleCompany?.description || "",
            website: singleCompany?.website || "",
            location: singleCompany?.location || "",
            file: singleCompany?.file || null
        })
    },[singleCompany])

    return (
        <div>
            <Navbar />
            <div className='max-w-xl mx-auto my-10'>
                <form onSubmit={submitHandler}>
                    <div className='flex items-center gap-5 p-8'>
                        <Button onClick={() => navigate("/admin/companies")} variant="outline" className="flex items-center gap-2 text-gray-500 font-semibold">
                            <ArrowLeft />
                            <span>Back</span>
                        </Button>
                        <h1 className='font-bold text-xl'>Company Setup</h1>
                    </div>
                    <div className='flex-col min-[600px]:grid min-[600px]:grid-cols-2 min-[600px]:gap-4'>
                        <div className='ml-4 w-[85%] my-2'>
                            <Label>Company Name</Label>
                            <Input
                                type="text"
                                name="name"
                                value = {input.name}
                                onChange = {changeEventHandler}
                            />
                        </div>
                        <div className='ml-4 w-[85%] my-2'>
                            <Label>Description</Label>
                            <Input
                                type="text"
                                name="description"
                                value = {input.description}
                                onChange = {changeEventHandler}
                            />
                        </div>
                        <div className='ml-4 w-[85%] my-2'>
                            <Label>Website</Label>
                            <Input
                                type="text"
                                name="website"
                                value = {input.website}
                                onChange = {changeEventHandler}
                            />
                        </div>
                        <div className='ml-4 w-[85%] my-2'>
                            <Label>Location</Label>
                            <Input
                                type="text"
                                name="location"
                                value = {input.location}
                                onChange = {changeEventHandler}
                            />
                        </div>
                        <div className='ml-4 w-[85%] my-2'>
                            <Label>Logo</Label>
                            <Input
                                type="file"
                                accept="image/*"
                                onChange = {changeFileHandler}
                            />
                        </div>
                    </div>
                    {
                        loading ? <Button className='ml-4 w-[85%] min-[600px]:w-full my-4'> <Loader2 className='mr-2 h-4 w-4 animate-spin' /> Please wait </Button> : <Button type="submit" className="ml-4 w-[85%] min-[600px]:w-full my-4">Update</Button>
                    }
                </form>
            </div>

        </div>
    )
}

export default CompanySetup