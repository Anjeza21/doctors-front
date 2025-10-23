import{BrowserRouter as Router, Routes, Route} from "react-router-dom"
import Navigationbar from "./components/Navigationbar";
import Home from "./pages/Home";
import Doctors from "./pages/Doctors";
import Profile from "./pages/Profile";
 import Appointment from "./pages/Appointment";
 import MyVisits from "./pages/MyVisits";
import Navigation from "./components/Navigationbar";
import Footer from "./components/Footer";
import DoctorPanel from "./pages/DoctorPanel";
import Register from './pages/Register';
import Login from './pages/Login'; 
import Departments from "./pages/Departments";
import React from "react";
function App() {
  return (

    <Router> 
      <Navigation/>
     <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/doctors" element={<Doctors/>} /> 
      <Route path="/profile/:department" element={<Profile/>} />
      <Route path="/myvisits" element={<MyVisits/>} />
      <Route path="/appointment" element={<Appointment/>} />
        <Route path="/docotrpanel" element={<DoctorPanel/>} />
        <Route path="/register" element={<Register />} />
        <Route path="/departments" element={<Departments />} />
                <Route path="/login" element={<Login />} /> 
         
        
     </Routes>

     <Footer />

</Router>
 )}
export default App;