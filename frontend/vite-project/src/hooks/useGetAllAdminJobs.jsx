import { setAllAdminJobs } from '@/redux/jobSlice'
import axios from 'axios'
import { useEffect } from 'react'
import { useDispatch } from 'react-redux'

const useGetAllAdminJobs = () => {
    const dispatch = useDispatch();
    useEffect(()=>{
        const fetchJobs = async () => {
            try {
                const res = await axios.post(`http://localhost:3000/api/v1/job/getadminjobs`,{},{withCredentials:true});
                console.log('called');
                if(res.data.success){
                    dispatch(setAllAdminJobs(res.data.jobs));
                }
            } catch (error) {
                console.log(error);
            }
        }
        fetchJobs();
    },[])
}

export default useGetAllAdminJobs