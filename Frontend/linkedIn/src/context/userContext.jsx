import { createContext, useState, useEffect, useContext } from "react";
import { AuthDataContext } from "./AuthContext";
import axios from "axios";
export const UserDataContext = createContext();
const UserContext = ({ children }) => {
  const [userData, setUserData] = useState(null);
  const [edit,setEdit]=useState(false)
  const [post,setPost]=useState(false)
  const {serverUrl}=useContext(AuthDataContext)
  let [postData,setPostData]=useState([])
  const fetchUser = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5000/api/user/current", // your endpoint
          { withCredentials: true }
        );
        setUserData(res.data.user);
      } catch (err) {
        setUserData(null);
      }
    };
     const getPost = async () => {
  try {
    let result = await axios.get(serverUrl + "/api/post/getallpost", {
      withCredentials: true
    });

    console.log(result);
    setPostData(result.data)
  } catch (error) {
    console.log(error);
  }
};
   useEffect(() => {//retains userData after react refreshes
     fetchUser();
     getPost()
  }, []);
  return (
    <UserDataContext.Provider
      value={{ userData, setUserData,edit,setEdit,post,setPost, getPost,postData,setPostData }}
    >
      {children}
    </UserDataContext.Provider>
  );
};
export default UserContext;