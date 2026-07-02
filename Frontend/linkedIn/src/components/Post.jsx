import react, { useContext, useState } from 'react'
import dp from '../assets/dp.svg'
import { FiPlus } from "react-icons/fi";
import { UserDataContext } from '../context/userContext';
import { BiLike } from "react-icons/bi";
import { BiComment } from "react-icons/bi";
import axios from 'axios';
import { AuthDataContext } from '../context/AuthContext';
const Post = ({ id, author, like, comment, description, image }) => {
    let { userData, setUserData, edit, setEdit, post, setPost, postData, setPostData,getPost } = useContext(UserDataContext)
    const [showComment, setShowComment] = useState(false);
    const [more,setMore]=useState(false)
    const liked = like.includes(userData._id);
    const commented = comment.some(//need to understand
  (c) => c.user._id === userData._id
);
     let { serverUrl } = useContext(AuthDataContext)
     let [content,setContent]=useState("")
     const [posted,setPosted]=useState(false)
    const handleLike = async (id) => {
  try {
    const result = await axios.put(
      serverUrl + "/api/post/likepost/" + id,
      {},
      {
        withCredentials: true,
      }
    );
    console.log(result.data);
    await getPost(); // refreshes post
  } catch (error) {
    console.log(error);
  }
};
    const handleComment = async (id) => {
        setPosted(true)
  try {
    const result = await axios.post(
      serverUrl + "/api/post/commentpost/" + id,
      {content},
      {
        withCredentials: true,
      }
    );
    console.log(result.data);
    setPosted(false)
    setContent("");
    await getPost(); // refreshes post
  } catch (error) {
    console.log(error);
  }
};
    return (
        <div className='flex flex-col gap-[10px] bg-white shadow-lg rounded-lg'>
            <div className='flex gap-[5px] p-4'>
                <img src={author.profileImage || dp} alt="" className="w-13 h-13 rounded-full"/>
                <div className='flex flex-col'>
                    <p className='font-semibold text-[18px]'>{author.firstName} {author.lastName}</p>
                    <p className='text-[13px] text-gray-400'>{author.headline}</p>
                    <p className='text-[13px] text-gray-400'>{author.headline}</p>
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
                    <BiLike size={22}  className={liked ? "text-blue-600 cursor-pointer" : "text-gray-600 cursor-pointer"} onClick={() => handleLike(id)}/>
                    <p>Like</p>
                </div>
                <div className='flex gap-[4px] items-center'>
                    <BiComment size={22} className={commented ? "text-blue-600 cursor-pointer" : "text-gray-600 cursor-pointer"} onClick={() => setShowComment(!showComment)} />
                    <p>comment</p>
                </div>
            </div>
            {showComment && (
  <div className="px-4 pb-4">
    <div className="flex items-center gap-3">
      <img
        src={userData.profileImage || dp}
        className="w-10 h-10 rounded-full"
        alt=""
      />

      <input
        type="text"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Add a comment..."
        className="flex-1 border rounded-full px-4 py-2 outline-none"
      />

      <button
        onClick={() => handleComment(id)}
        disabled={!content.trim()}
        className={`${content.trim()?"bg-blue-600":"bg-gray-400"} text-white px-4 py-2 rounded-full cursor-pointer`}
      >
        {posted?"Posting...":"Post"}
      </button>
    </div>

    <div className="mt-5 flex flex-col gap-4">
      {comment.map((item) => (
        <div key={item._id} className="flex gap-3">
          <img
            src={item.user.profileImage || dp}
            className="w-10 h-10 rounded-full"
            alt=""
          />

          <div className="bg-gray-100 rounded-xl px-4 py-2">
            <p className="font-semibold">
              {item.user.firstName} {item.user.lastName}
            </p>

            <p className="text-sm text-gray-500">
              {item.user.headline}
            </p>

            <p className="mt-1 whitespace-pre-wrap">
              {item.content}
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>
)}
        </div>
    );
};

export default Post;