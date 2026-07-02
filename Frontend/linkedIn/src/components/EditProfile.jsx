import React, { useContext, useRef, useState } from "react";
import { RxCross1 } from "react-icons/rx";
import { UserDataContext } from "../context/userContext";
import dp from '../assets/dp.svg'
import axios from "axios";
import { AuthDataContext } from "../context/AuthContext";
const EditProfile = () => {
    const { userData, setUserData, edit, setEdit } = useContext(UserDataContext)
    const [firstName, setFirstName] = useState(userData.firstName || "")
    const [lastName, setLastName] = useState(userData.lastName || "")
    const [userName, setUserName] = useState(userData.userName || "")
    const [gender, setGender] = useState(userData.gender || "");
    const [email, setEmail] = useState(userData.email || "")
    const [location, setLocation] = useState(userData.location || "")
    const [description, setDescription] = useState(userData.headline || "")
    const [skills, setSkills] = useState(userData.skills || [])
    const [newSkills, setNewSkills] = useState("")
    const [education, setEducation] = useState(userData.education || [])
    const [newEducation, setNewEducation] = useState({
        college: "",
        degree: "",
        fieldOfStudy: "",
    })
    const [frontendProfileImage, setFrontendProfileImage] = useState(userData.profileImage || dp);
    const [backendProfileImage, setBackendProfileImage] = useState(null);
    const [frontendCoverImage, setFrontendCoverImage] = useState(userData.coverImage || dp);
    const [backendCoverImage, setBackendCoverImage] = useState(null);
    let { serverUrl } = useContext(AuthDataContext)
    const [saving,setSaving]=useState(false)
    const addNewSkill = () => {
        try {
            const skill = newSkills.trim();
            if (newSkills && !skills.includes(skill)) {
                setSkills([...skills, skill])
            }
            setNewSkills("")
        } catch (error) {
            console.log(error)
        }
    }
    const addNewEducation = () => {
        try {
            // let newEducation = newEducation.college.trim();
            if (newEducation.college && newEducation.degree && newEducation.fieldOfStudy) {
                setEducation([...education, newEducation])
            }
            setNewEducation(
                {
                    college: "",
                    degree: "",
                    fieldOfStudy: "",
                }
            )
        } catch (error) {
            console.log(error)
        }
    }
    const profileImage = useRef()
    const coverImage = useRef()
    const handleProfileImage = (e) => {
        try {
            const image = e.target.files[0]
            if (!image) return;
            setBackendProfileImage(image)
            setFrontendProfileImage(URL.createObjectURL(image))
        } catch (error) {
            console.log(error)
        }
    }
    const handleCoverImage = (e) => {
        try {
            const image = e.target.files[0]
            if (!image) return;
            setBackendCoverImage(image)
            setFrontendCoverImage(URL.createObjectURL(image))
        } catch (error) {
            console.log(error)
        }
    }
    const handleSave = async () => {
        setSaving(true)
        try {
            let formData = new FormData()// orelse we need to send phtots in base64 and then conversion,hectic
            formData.append("firstName", firstName);
            formData.append("lastName", lastName);
            formData.append("userName", userName);
            formData.append("gender", gender);
            formData.append("location", location);
            formData.append("headline", description);

            formData.append("skills", JSON.stringify(skills));
            formData.append("education", JSON.stringify(education));

            if (backendProfileImage) {
                formData.append("profileImage", backendProfileImage);
            }

            if (backendCoverImage) {
                formData.append("coverImage", backendCoverImage);
            }
            let result = await axios.put(serverUrl + "/api/user/updateuser", formData, { withCredentials: true })
            console.log(result)
            setUserData(result.data)
            setSaving(false)
            setEdit(false)
        } catch (error) {
            console.log(error.response.data.message)
            setSaving(false)
        }
    }
    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center">
            <input type="file" hidden accept="image/*" ref={profileImage} onChange={handleProfileImage} />
            <input type="file" hidden accept="image/*" ref={coverImage} onChange={handleCoverImage} />
            <div className="absolute inset-0 bg-black/50"></div>
            <div className="relative p-[10px] w-[90%] max-w-[700px] max-h-[80%] overflow-y-auto bg-white rounded-lg shadow-lg z-[200] flex flex-col gap-10">
                <div className="h-[40%] relative">
                    <img src={frontendCoverImage} alt="cover" className="w-full h-full object-cover cursor-pointer" onClick={() => coverImage.current.click()} />
                    <img src={frontendProfileImage} alt="profile" className="absolute left-[5%] bottom-[-40px] w-24 h-24 rounded-full border-4 border-white object-cover cursor-pointer" onClick={() => profileImage.current.click()} />
                </div>
                <button className="absolute top-4 right-4 cursor-pointer" onClick={() => setEdit(false)}>
                    <RxCross1 size={24} className="text-gray-800 font-medium" />
                </button>
                <div className="flex flex-col gap-[20px] p-[20px]">
                    <input type="text" placeholder="FirstName" value={firstName} className="border-black border-[1px] rounded-xl w-full p-[12px] h-[40px]" onChange={(e) => setFirstName(e.target.value)} />
                    <input type="text" placeholder="LastName" value={lastName} className="border-black border-[1px] rounded-xl w-full p-[12px] h-[40px]" onChange={(e) => setLastName(e.target.value)} />
                    <input type="text" placeholder="UserName" value={userName} className="border-black border-[1px] rounded-xl w-full p-[12px] h-[40px]" onChange={(e) => setUserName(e.target.value)} />
                    <input type="text" placeholder="Email" value={email} className="border-black border-[1px] rounded-xl w-full p-[12px] h-[40px]" onChange={(e) => setEmail(e.target.value)} disabled />
                    <input type="text" placeholder="Gender(Male/Female/Others)(" value={gender} className="border-black border-[1px] rounded-xl w-full p-[12px] h-[40px]" onChange={(e) => setGender(e.target.value)} />
                    <input type="text" placeholder="Location" value={location} className="border-black border-[1px] rounded-xl w-full p-[12px] h-[40px]" onChange={(e) => setLocation(e.target.value)} />
                    <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" rows={4} className="w-full border border-gray-300 rounded-xl px-4 py-3 resize-none outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div className=" w-[95%] ml-[20px] p-[20px] border-[1px] border-gray-600 flex flex-col gap-[10px] rounded-lg">
                    <h1 className="text-[19px] font-semibold">Skills</h1>
                    {skills && (
                        <div className="flex flex-wrap gap-2">
                            {skills.map((skill, index) => (
                                <div key={index} className="flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-700 rounded-full">{skill}
                                    <button type="button" onClick={() => setSkills(skills.filter((_, i) => i !== index))} className="cursor-pointer">
                                        <RxCross1 size={12} />
                                    </button></div>
                            ))}
                        </div>
                    )}
                    <div className="flex flex-col gap-[10px] items-start">
                        <input type="text" placeholder="add new skill" value={newSkills} onChange={(e) => setNewSkills(e.target.value)} className="w-full h-[50px] outline-none border border-gray-600 px-[10px] py-[5px] text-[16px] rounded-lg" />
                        <button
                            className="w-[100%] h-[40px] rounded-full border-[1px] border-[#2dc0ff] text-[#2dc0ff] cursor-pointer" onClick={addNewSkill}>Add</button>
                    </div>
                </div>
                <div className=" w-[95%] ml-[20px] p-[20px] border-[1px] border-gray-600 flex flex-col gap-[10px] rounded-lg">
                    <h1 className="text-[19px] font-semibold">Education</h1>
                    {education && (
                        <div className="flex flex-col gap-2">
                            {education.map((edu, index) => (
                                <div key={index} className="relative flex flex-col items-start gap-2 px-3 py-1 bg-blue-100 text-blue-700 rounded-lg">
                                    <button type="button" className="absolute top-3 right-3 cursor-pointer" onClick={() => setEducation(education.filter((_, i) => i !== index))}>
                                        <RxCross1 size={12} />
                                    </button>
                                    <div>College:{edu.college}</div>
                                    <div>Degree:{edu.degree}</div>
                                    <div>FieldOfStudy:{edu.fieldOfStudy}</div>
                                </div>
                            ))}
                        </div>
                    )}
                    <div className="flex flex-col gap-[10px] items-start">
                        <input type="text" placeholder="college" value={newEducation.college} onChange={(e) => setNewEducation({ ...newEducation, college: e.target.value })} className="w-full h-[50px] outline-none border border-gray-600 px-[10px] py-[5px] text-[16px] rounded-lg" />
                        <input type="text" placeholder="degree" value={newEducation.degree} onChange={(e) => setNewEducation({ ...newEducation, degree: e.target.value })} className="w-full h-[50px] outline-none border border-gray-600 px-[10px] py-[5px] text-[16px] rounded-lg" />
                        <input type="text" placeholder="field of study" value={newEducation.fieldOfStudy} onChange={(e) => setNewEducation({ ...newEducation, fieldOfStudy: e.target.value })} className="w-full h-[50px] outline-none border border-gray-600 px-[10px] py-[5px] text-[16px] rounded-lg" />
                        <button className="w-[100%] h-[40px] rounded-full border-[1px] border-[#2dc0ff] text-[#2dc0ff] cursor-pointer" onClick={addNewEducation}>Add</button>
                    </div>
                </div>
                <div className="flex justify-end p-4">
                    <button disable={saving} className="bg-blue-700 text-white px-5 py-2 rounded-full cursor-pointer" onClick={handleSave}>{saving?"Saving...":"Save"}</button>
                </div>
            </div>
        </div>
    );
};

export default EditProfile;