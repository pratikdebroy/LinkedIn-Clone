import react, { useContext } from 'react'
import { Routes, Route, Navigate } from "react-router-dom";
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Signup from './pages/Signup.jsx'
import { UserDataContext } from './context/userContext.jsx'
import Navbar from './components/Navbar.jsx';
const App = () => {
  let { userData } = useContext(UserDataContext)
  return (
    <div>
      <Routes>
        <Route path="/" element={userData ? <Home /> : <Navigate to="/login" />} />
        <Route path="/login" element={userData ? <Navigate to="/" /> : <Login />} />
        <Route path="/signup" element={userData ? <Navigate to="/" /> : <Signup />} />
      </Routes>
    </div>
  );
};

export default App;