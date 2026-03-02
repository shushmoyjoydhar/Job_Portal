import React, { useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover.jsx";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar.jsx";
import { Button } from "../ui/button.jsx";
import { LogOut, Menu, User2 } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { setUser } from "@/redux/authSlice.js";
import { logoutCompany } from "@/redux/companySlice.js";
import { toast } from "sonner";
import { logoutJob } from "@/redux/jobSlice.js";

function Navbar() {
  const { user } = useSelector(store => store.authSlice);
  const dispatch = useDispatch()
  const navigate = useNavigate();
  const [menu, setMenu] = useState(true);

  const logOutHandler = async () => {
    try {
      const res = await axios.post(`http://localhost:3000/api/v1/user/logout`, {}, { withCredentials: true })
      console.log(res)
      if (res.data.success) {
        dispatch(setUser(null));
        dispatch(logoutCompany());
        dispatch(logoutJob());
        
        toast.success(res.data.message)
        navigate("/");
      }

    } catch (error) {
      console.log(error.response.data.message)
      toast.error(error.response.data.message)
    }
  }

  return (
    <div className="bg-white sticky top-0 w-full shadow-sm z-[100]" >
      <div className="flex items-center justify-between mx-auto max-w-7xl h-16">
        <div>
          <h1 className="text-2xl font-bold">
            Job<span className="text-[#F83002]">Portal</span>
          </h1>
        </div>
        <div className="min-[550px]:hidden">

          <Popover className="mt-5">
            <PopoverTrigger asChild>
              <Button variant="outline" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[200px] h-screen mt-2.5">


              <ul className="flex-col font-3 items-center gap-20">
                {
                  user && user.role === 'recruiter' ? (
                    <>
                      <li className="w-[150px] h-[30px] m-2 flex items-center hover:shadow-[0_0_20px_rgba(0,0,0,0.1)] pl-4 rounded-md"><Link to="/admin/companies">Companies</Link></li>
                      <li className="w-[150px] h-[30px] m-2 flex items-center hover:shadow-[0_0_20px_rgba(0,0,0,0.1)] pl-4 rounded-md"><Link to="/admin/jobs">Jobs</Link></li>
                    </>
                  ) : (
                    <>
                      <li className="w-[150px] h-[30px] m-2 flex items-center hover:shadow-[0_0_20px_rgba(0,0,0,0.1)] pl-4 rounded-md"><Link to="/">Home</Link></li>
                      <li className="w-[150px] h-[30px] m-2 flex items-center hover:shadow-[0_0_20px_rgba(0,0,0,0.1)] pl-4 rounded-md"><Link to="/jobs">Jobs</Link></li>
                      <li className="w-[150px] h-[30px] m-2 flex items-center hover:shadow-[0_0_20px_rgba(0,0,0,0.1)] pl-4 rounded-md"><Link to="/browse">Browse</Link></li>
                    </>
                  )
                }
              </ul>

              {!user ? (
                <>
                  <li className="w-[150px] h-[30px] m-2 flex items-center hover:shadow-[0_0_20px_rgba(0,0,0,0.1)] pl-4 rounded-md"><Link to="/login">Login</Link></li>
                  <li className="w-[150px] h-[30px] m-2 flex items-center hover:shadow-[0_0_20px_rgba(0,0,0,0.1)] pl-4 rounded-md"><Link to="/signup">SignUp</Link></li>
                </>
              ) : <ul>
                <>
                  <li className="w-[150px] h-[30px] m-2 flex items-center hover:shadow-[0_0_20px_rgba(0,0,0,0.1)] pl-4 rounded-md"><Link to="/profile">View Profile</Link></li>
                  <li className="w-[150px] h-[30px] m-2 flex items-center hover:shadow-[0_0_20px_rgba(0,0,0,0.1)] pl-4 rounded-md"><Link onClick={logOutHandler}>Logout</Link></li>
                </>
              </ul>}

            </PopoverContent>
          </Popover>


        </div>

        <div className="hidden min-[550px]:flex items-center gap-12">
          <ul className="flex font-medium items-center gap-5">
            {
              user && user.role === 'recruiter' ? (
                <>
                  <li><Link to="/admin/companies">Companies</Link></li>
                  <li><Link to="/admin/jobs">Jobs</Link></li>
                </>
              ) : (
                <>
                  <li><Link to="/">Home</Link></li>
                  <li><Link to="/jobs">Jobs</Link></li>
                  <li><Link to="/browse">Browse</Link></li>
                </>
              )
            }
          </ul>

          {!user ? (
            <div className="flex items-center gap-2">
              <Link to="/login"><Button variant="outline">Login</Button></Link>
              <Link to="/signup"><Button className="bg-[#6A38C2] hover:bg-[#5b30a6]">SignUp</Button></Link>
            </div>
          ) : (
            <Popover>
              <PopoverTrigger asChild>
                <Avatar className="cursor-pointer">
                  <AvatarImage src={user?.profile?.profilePhoto} />
                  <AvatarFallback>U</AvatarFallback>
                </Avatar>
              </PopoverTrigger>
              <PopoverContent>
                <div className="flex flex-col items-center justify-center">
                  <Avatar className="cursor-pointer">
                    <AvatarImage src={user?.profile?.profilePhoto} />
                    <AvatarFallback>U</AvatarFallback>
                  </Avatar>
                  <h4 className="font-medium">{user?.fullname}</h4>
                </div>
                <div className="flex flex-col my-2 text-gray-600">
                  <div className="flex w-fit items-center gap-2 cursor-pointer">
                    {
                      user && user.role === 'student' && (
                        <div className='flex w-fit items-center gap-2 cursor-pointer'>
                          <User2 />
                          <Button variant="link"> <Link to="/profile">View Profile</Link></Button>
                        </div>
                      )
                    }
                  </div>
                  <div className="flex w-fit items-center gap-2 cursor-pointer">
                    <LogOut />
                    <Button onClick={logOutHandler} variant="link">Logout</Button>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          )}
        </div>
      </div>
    </div>
  );
}

export default Navbar;
