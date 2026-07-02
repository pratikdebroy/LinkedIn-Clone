import react, { useContext, useState } from 'react'
import linkedinlogo from '../assets/linkedinlogo.svg'
import { useNavigate } from 'react-router-dom';
import axios from 'axios'
import { AuthDataContext } from '../context/AuthContext';
import {UserDataContext} from '../context/userContext.jsx'
const Signup = () => {
   const [clickShow,setClickShow]=useState(false)
   let navigate=useNavigate()
   const [firstName,setFirstName]=useState("")
   const [lastName,setLastName]=useState("")
   const [userName,setUserName]=useState("")
   const [email,setEmail]=useState("")
   const [password,setPassword]=useState("")
   const [error,setError]=useState("")
   const [loading,setLoading]=useState(false)
   let {serverUrl}=useContext(AuthDataContext)
   let {userData,setUserData}=useContext(UserDataContext)
   const handleSignUp= async (e)=>{
    e.preventDefault()//page will not refresh
    setLoading(true)
    try {
        let result=await axios.post(serverUrl+"/api/auth/signup",{
            firstName,
            lastName,
            userName,
            email,
            password
    },{withCredentials:true}) 
    console.log(result)
    setUserData(result.data.user)
    navigate("/")
    setLoading(false)
    setFirstName("")
    setLastName("")
    setEmail("")
    setUserName("")
    setPassword("")
    setError("")
    } catch (error) {  
        setLoading(false)
     setError(error.response?.data?.message || "Sucessfully signed In");//returns the message sent by backend
    }
   }
  return (
    <div className='w-full h-screen bg-[white] flex flex-col justify-center items-center'>
    <div className= ' w-full flex items-center'  >
        <img src={linkedinlogo} alt="LinkedIn Image"  className="absolute top-6 left-6 w-10"/>
    </div>
    <div className=' flex justify-center items-center flex-col w-[90%] max-w-md p-8   shadow-lg'>
        <form  className="w-[90%] flex flex-col gap-4" onSubmit={handleSignUp}>
        <h1 className="text-3xl font-bold text-center">SignIn</h1>
        <input type="text" placeholder='firstname' value={firstName} onChange={(e)=>setFirstName(e.target.value)} className="border p-3 rounded-md" required/>
        <input type="text" placeholder='lastname' value={lastName} onChange={(e)=>setLastName(e.target.value)} className="border p-3 rounded-md" required/>
        <input type="text" placeholder='username' value={userName} onChange={(e)=>setUserName(e.target.value)} className="border p-3 rounded-md" required/>
        <input type="email" placeholder='email' value={email} onChange={(e)=>setEmail(e.target.value)} className="border p-3 rounded-md" required/>
        
        {error && (//This means if error has a value render it or else don't
  <p className="text-red-600 text-sm">
    {error}
  </p>
)}
        <div className='relative'>
             <input type={clickShow?"text":"password"} placeholder='password' value={password} onChange={(e)=>setPassword(e.target.value)} className="border p-3 rounded-md w-full" required/>
             <span className='absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-blue-600 font-medium' onClick={()=>setClickShow(!clickShow)}>{clickShow ? "Hide" : "show"}</span>
        </div>
        <button  type="submit" className="bg-blue-500 text-white p-3 rounded-md hover:bg-blue-600">{loading?(
    <span className="flex items-center justify-center gap-2">
      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
      Loading...
    </span>
  ):"submit"}</button>
        </form>
        <div className='mt-2'>
            <span>Already have an account?</span>
            <span className='text-blue-600 ml-[5px] cursor-pointer' onClick={()=>navigate("/login")}>login</span>
        </div>
    </div>
    </div>
  );
};

export default Signup;