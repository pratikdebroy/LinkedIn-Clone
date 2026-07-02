import react, { useContext, useState } from 'react'
import dp from '../assets/dp.svg'
import { FiPlus } from "react-icons/fi";
import { UserDataContext } from '../context/userContext';
import { BiLike } from "react-icons/bi";
import { BiComment } from "react-icons/bi";
const post = ({ id, author, like, comment, description, image }) => {
    let { userData, setUserData, edit, setEdit, post, setPost, postData, setPostData } = useContext(UserDataContext)
    const [showComment, setShowComment] = useState(false);
    const [writeComment, setWriteComment] = useState("");
    const [more,setMore]=useState(false)
    return (
        <div className='flex flex-col gap-[10px] bg-white shadow-lg rounded-lg'>
            <div className='flex gap-[5px] p-4'>
                <img src={userData.profileImage || dp} alt="profileImage" className='w-13 h-13 rounded-full object-cover border cursor-pointer' />
                <div className='flex flex-col'>
                    <p className='font-semibold text-[18px]'>{userData.firstName} {userData.lastName}</p>
                    <p className='text-[13px] text-gray-400'>{userData.headline}</p>
                    <p className='text-[13px] text-gray-400'>{userData.headline}</p>
                </div>
                <div className='ml-auto'>
                    <button className="flex items-center gap-1 text-blue-600 font-semibold hover:bg-blue-50 px-3 py-2 rounded-full cursor-pointer">
                        <FiPlus size={18} />
                        <span>Connect</span>
                    </button>
                </div>
            </div>
            <div className='px-6 py-3 flex flex-col gap-[5px]'>
                <p className={`pl-[50px] whitespace-pre-wrap ${!more ? "max-h-[100px] overflow-hidden" : ""}`}>{description}</p>
               {description.length > 50 && (<p onClick={() => setMore(!more)} className="pl-[50px] font-semibold text-gray-500 cursor-pointer" > {more ? "read less..." : "read more..."}</p>)}
                {image && <img src={image} alt="" className='rounded-lg' />}
            </div>
            <div className='flex px-5 py-4 border-b-[1.5px] border-gray-400'>
                <div className='flex gap-[4px] items-center mr-auto'>
                    <BiLike size={22} className="text-blue-500" />
                    <p>{like.length}</p>
                </div>
                <div className='flex gap-[4px] items-center ml-auto'>
                    <p>{comment.length}</p>
                    <p>comments</p>
                </div>
            </div>
            <div className='flex gap-[20px] p-4'>
                <div className='flex gap-[4px] items-center'>
                    <BiLike size={22} className="text-gray-600 cursor-pointer" />
                    <p>Like</p>
                </div>
                <div className='flex gap-[4px] items-center'>
                    <BiComment size={22} className="text-gray-600 cursor-pointer" onClick={() => setShowComment(!showComment)} />
                    <p>comment</p>
                </div>
            </div>
            {showComment && (
                <div className="mt-3 flex items-center gap-3 px-4 pb-4 ">
                    <img src={userData.profileImage || dp} alt="profile" className="w-10 h-10 rounded-full" />
                    <input type="text" value={writeComment} onChange={(e) => setWriteComment(e.target.value)} placeholder="Add a comment..." className="flex-1 border rounded-full px-4 py-2 outline-none" />
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-full disabled:bg-gray-300 cursor-pointer" disabled={!writeComment.trim()}>Post</button></div>
            )}
        </div>
    );
};

export default post;