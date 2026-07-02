import react, { useContext, useState } from 'react'
import Navbar from '../components/Navbar';
import dp from '../assets/dp.svg'
import { MdPhoto } from "react-icons/md";
import { MdVideoLibrary } from "react-icons/md";
import { MdArticle } from "react-icons/md";
import { UserDataContext } from '../context/userContext';
import TopStories from '../components/TopStories';
import EditProfile from '../components/EditProfile';
import CreatePost from '../components/CreatePost';
import Post from "../components/Post";
const Home = () => {
  let { userData, setUserData,edit,setEdit,post,setPost,postData,setPostData } = useContext(UserDataContext)
  const stories = [
    {
      news: "India's fastest-growing jobs in sports",
      time: "1d ago",
      readers: "15,204",
    },
    {
      news: "AI startups continue to raise record funding",
      time: "3h ago",
      readers: "8,920",
    },
    {
      news: "Remote work trends in 2026",
      time: "5h ago",
      readers: "12,301",
    },
  ];
  return (
    <>
      <Navbar />
      {post && <CreatePost/>}
      {edit && <EditProfile/>}
      <div className='flex items-start justify-center gap-[20px] py-[15px] px-[10px] bg-[#f0eef4]'>
        <div className='w-[25%] min-h-[600px] flex flex-col gap-[20px]'>
          <div className='w-full bg-white h-[350px] shadow-lg rounded-lg flex flex-col gap-[20px] p-[20px] py-[30px]'>
            <div className="h-24 relative">
              <img src={userData.coverImage || dp} alt="cover"  onClick={()=>setEdit(true)} className="w-full h-full object-cover"/>
              <img src={userData.profileImage || dp} alt="profile" onClick={()=>setEdit(true)} className="absolute left-5 top-12 w-20 h-20 rounded-full border-4 border-white object-cover cursor-pointer"/>
            </div>
            <div className='w-full h-[350px] rounded-lg flex flex-col gap-[5px] p-[20px] py-[30px]'>
            <p className='font-bold'>{userData.firstName} {userData.lastName}</p>
            <p>{userData.headline}</p>
            <p className='font-light font-'>{userData.location}</p>
            <button className='border-2 border-blue-400 rounded-full p-[7px] cursor-pointer hover:bg-blue-100 hover:border-0' onClick={()=>setEdit(true)}>Edit Profile</button>
          </div>
          </div>
          <div className='w-full h-[70px] shadow-lg rounded-lg flex flex-col gap-[20px] p-[20px] py-[10px] bg-white'>
            <div>
              <p className='font-light font-'>Grow your career with premium</p>
              <p className='font-bold cursor-pointer font-'>Don't miss premium,click here</p>
            </div>
          </div>
          <div className='w-full h-[100px] shadow-lg bg-white rounded-lg flex flex-col gap-[20px] p-[20px] py-[15px]'>
            <p className='font-bold cursor-pointer'>Profile viewers</p>
            <p className='font-bold cursor-pointer'>Your posts</p>
          </div>
        </div>
        <div className='w-[50%] flex flex-col gap-[20px] '>
          <div className='w-full h-[150px] shadow-lg rounded-lg flex flex-col bg-white'>
            <div className='flex gap-[10px] items-center p-[10px]'>
              <img src={userData.profileImage || dp} alt="profileImage" className='w-13 h-13 rounded-full object-cover border cursor-pointer' />
              <input type="text" placeholder='Start a post' className='border-black border-2 rounded-full w-[90%] p-[12px] h-[40px] hover:bg-gray-100 font-semibold' onClick={()=>setPost(true)}/>
            </div>
            <div className='flex gap-[30px] items-center p-[5px] justify-evenly '>
              <div className='flex gap-[10px]'>
                <MdPhoto size={24} className="text-blue-500 cursor-pointer" />
                <span>Photo</span>
              </div>
              <div className='flex gap-[10px]'>
                <MdVideoLibrary size={22} className="text-green-500 cursor-pointer" />
                <span>Video</span>
              </div>
              <div className='flex gap-[10px]'>
                <MdArticle size={24} className="text-orange-500 cursor-pointer" />
                <span>Article</span>
              </div>
            </div>
          </div>
          <div className='w-full flex flex-col gap-[10px]'>
            {postData.map((post, index)=>(
               <Post key={index} id={post._id} description={post.description} author={post.author} image={post.image} like={post.like} comment={post.comment}/>
            ))}
          </div>
        </div>
        <div className='w-[25%] min-h-[400px] shadow-lg rounded-lg flex flex-col p-[20px] gap-[10px] bg-white'>
          <div className='font-bold text-2xl'>LinkedIn News</div>
          <div className='text-lg text-gray-500'>
            <p>Top Stories</p>
            {stories.map((story, index) => (
              <TopStories
                key={index}
                news={story.news}
                time={story.time}
                readers={story.readers}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;