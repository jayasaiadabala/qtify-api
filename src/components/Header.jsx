import React from "react"
import logo from '../assets/images/logo.png'
import { IoSearch } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
const Header = ()=>{
    const navigate = useNavigate();
    return(
        <div id="header">
            <img src={logo} alt="logo" style={{width:'5%',cursor:'pointer'}} onClick={()=>{navigate('/')}}/>
            <div id="searchElement">
                <input type="text" placeholder="Search an album of your choice"/>
                <IoSearch style={{height:'5vh',width:'5vh',borderLeft:'1px solid rgba(128, 128, 128, 0.414)',borderRadius:'0.2vw'}}/>
            </div>
            <button>Give Feedback</button>
        </div>
    )
}

export default Header;