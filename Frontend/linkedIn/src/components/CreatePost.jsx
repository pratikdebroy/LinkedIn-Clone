import react, { useContext, useRef, useState } from 'react'
import { RxCross1 } from "react-icons/rx";
import { UserDataContext } from '../context/userContext';
import { MdPermMedia } from "react-icons/md";
import { MdArrowDropDown } from "react-icons/md";
import dp from "../assets/dp.svg";
import { AuthDataContext } from '../context/AuthContext';
import axios from "axios";

const CreatePost = () => {
    let { userData, setUserData, post, setPost } = useContext(UserDataContext)
    let [content, setContent] = useState("")
    let [postButton, setPostButton] = useState(false)
    let { serverUrl } = useContext(AuthDataContext)
    const [frontendPostImage, setFrontendPostImage] = useState("");
    const [backendPostImage, setBackendPostImage] = useState("");
    const [posting,setPosting]=useState(false)
    const postImage = useRef()
    const handleChange = (e) => {
        setContent(e.target.value);
        e.target.style.height = "auto";
        e.target.style.height = `${e.target.scrollHeight}px`;
    };
    const handlePostImage = async (e) => {
        try {
            const image = e.target.files[0]
            if (!image) return;
            setBackendPostImage(image)
            setFrontendPostImage(URL.createObjectURL(image))

        } catch (error) {
            console.log(error)
        }
    }
    const handlePostButton = async () => {
        setPosting(true)
        try {
            const formData = new FormData();
            formData.append("description", content);
            if (backendPostImage) {
                formData.append("image", backendPostImage);
            }
            const result = await axios.post(serverUrl + "/api/post/createpost",formData, { withCredentials: true })
            setPosting(false)
            console.log(result)
            setPost(false)
        } catch (error) {
            console.log(error)
        }
    }
    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center">
            <input type="file" hidden accept="image/*" ref={postImage} onChange={handlePostImage} />
            <div className="absolute inset-0 bg-black/50"></div>
            <div className="relative p-[10px] w-[90%] max-w-[700px] max-h-[85%] overflow-y-auto bg-white rounded-lg shadow-lg z-[200] flex flex-col gap-10">
                <button className="absolute top-4 right-4 cursor-pointer" onClick={() => setPost(false)}>
                    <RxCross1 size={24} className="text-gray-800 font-medium" />
                </button>
                <div className='flex gap-[10px] items-center hover:bg-gray-100 w-fit p-3 rounded-lg cursor-pointer'>
                    <img src={userData.profileImage || dp} alt="profileImage" className='w-13 h-13 rounded-full object-cover border cursor-pointer' />

                    <div className='flex flex-col gap-[1px]'>
                        <div className='flex gap-[5px] items-center'>
                            <p className='font-semibold text-[20px]'>{userData.firstName} {userData.lastName}</p>
                            <MdArrowDropDown size={28} className="text-gray-500" />
                        </div>
                        <p className='text-gray-400'>Post to anyone</p>
                    </div>
                </div>
                <div>
                    <textarea value={content} placeholder="What do you want to talk about?" className="w-full resize-none overflow-hidden outline-none text-[20px]" rows={5} onChange={handleChange} />
                    {frontendPostImage &&
                        <img src={frontendPostImage} alt="PostImage" className="w-full h-full object-cover" />}
                </div>
                <div className='flex items-center gap-[20px] py-2 border-t-[1.5px] border-gray-300'>
                    <button className='p-1 border-[2px] rounded-full border-yellow-700 text-yellow-700 cursor-pointer'>Enhance With Premium</button>
                    <MdPermMedia size={24} className="text-gray-500 cursor-pointer" onClick={() => postImage.current.click()} />
                    <div className='ml-auto'>
                        <button disabled={!content.trim() && !backendPostImage} className={`px-5 py-1 rounded-full text-white ${content || frontendPostImage ? "bg-blue-700 hover:bg-blue-900 cursor-pointer" : "bg-gray-400 cursor-not-allowed"}`}  onClick={handlePostButton}>{posting?"Posting...":"Post"}</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CreatePost;