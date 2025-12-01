// Sidebar.jsx
import React from 'react'
import { useNavigate } from 'react-router'
import { CiHome } from "react-icons/ci";
import { FaBookmark } from "react-icons/fa6";
import { CgProfile } from "react-icons/cg";
import { MdAutoStories } from "react-icons/md";
import { TfiStatsUp } from "react-icons/tfi";
import "./Sidebar.css";

const Sidebar = () => {
    var nav=useNavigate()
  return (
    <div className="sidebar">
        <div className="sidebar-menu">
            <h1 className="sidebar-item" onClick={()=>{nav("/")}}>
                <CiHome className="s-icon" /> Home
            </h1>

            <h1 className="sidebar-item" onClick={()=>{nav("/library")}}>
                <FaBookmark className="s-icon" /> Library
            </h1>

            <h1 className="sidebar-item" onClick={()=>{nav("/profile")}}>
                <CgProfile className="s-icon" /> Profile
            </h1>

            <h1 className="sidebar-item" onClick={()=>{nav("/stories")}}>
                <MdAutoStories className="s-icon" /> Stories
            </h1>

            <h1 className="sidebar-item" onClick={()=>{nav("/stats")}}>
                <TfiStatsUp className="s-icon" /> Stats
            </h1>
        </div>
    </div>
  )
}

export default Sidebar
