import react, { useContext,useState } from 'react'
import linkedinlogo from '../assets/linkedinlogo.svg'
import { FaHome } from "react-icons/fa";
import { HiUsers } from "react-icons/hi";
import { MdWork } from "react-icons/md";
import { BsChatDotsFill } from "react-icons/bs";
import { IoNotifications } from "react-icons/io5";
import dp from '../assets/dp.svg'
import { MdSettings } from "react-icons/md";
import { UserDataContext } from '../context/userContext';
import { useNavigate } from 'react-router-dom';
import { AuthDataContext } from '../context/AuthContext';
import axios from 'axios';
const Navbar = () => {
    const [toggle,setToggle]=useState(false)
    let {userData,setUserData}=useContext(UserDataContext)
    let navigate=useNavigate()
    let {serverUrl}=useContext(AuthDataContext)
    const handleSignOut=async ()=>{
        try {
            let result=await axios.get(serverUrl+'/api/auth/logout',{withCredentials:true})
            setUserData(null)
            console.log(result)
            navigate('/login')
        } catch (error) {
          console.log(error.response.data.message)  
        }
    }
  return (
    <>
    <div className="w-full h-16 flex items-center px-6 shadow-md bg-white">
  <div className="flex items-center gap-3">
    <img src={linkedinlogo} alt="LinkedIn" className="w-9" />
    <input type="text" placeholder="Search" className="w-64 px-4 py-2 rounded-full border border-gray-400 outline-none"/>
  </div>
  <div className="flex items-center gap-15 ml-40">
    <FaHome size={32} className='cursor-pointer' />
    <HiUsers size={32} className='cursor-pointer'/>
    <MdWork size={32} className='cursor-pointer'/>
    <BsChatDotsFill size={32} className='cursor-pointer'/>
    <IoNotifications size={32} className='cursor-pointer'/>
    <img src={userData.profileImage || dp} alt="dp" onClick={()=>setToggle(!toggle)} className="relative w-10 h-10 rounded-full object-cover border cursor-pointer" />
  </div>
  <div className='flex ml-30 gap-10 items-center'>
   <span className='text-yellow-700 cursor-pointer'>Buy Premium</span>
   <MdSettings size={32} className='cursor-pointer'/>
  </div>
</div>
<div
  className={`absolute ${
    toggle ? "" : "hidden"
  } mt-[34px] shadow-lg bg-white rounded-lg w-[300px]
  left-[780px] lg:left-[760px]
  flex flex-col items-center gap-3 p-4`}
>
    <img src={userData.profileImage || dp} alt="profileImage" className='w-10 h-10 rounded-full object-cover border cursor-pointer'/>
    <h1>{`${userData.userName}`}</h1>
<p>{userData.headline}</p>
<div className='flex gap-3'> 
    <button className='rounded-full border-2 text-blue-400 border-blue-700 px-[10px] py-[2px] cursor-pointer font-bold'>View profile</button>
    <button className='bg-blue-600 rounded-full px-[10px] cursor-pointer text-white font-bold'>Premium</button>
</div>
<div className='bg-gray-700 h-[1.5px] w-[90%]'></div>
<p className='mr-40 text-gray-500'>Help</p>
<p className='mr-31 text-gray-500'>Language</p>
<button className='rounded-full border-2 text-red-600 border-red-600 px-[10px] py-[2px] cursor-pointer font-bold' onClick={handleSignOut}>Sign Out</button>
</div>
</>
  );
};

export default Navbar;