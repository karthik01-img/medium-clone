// Write.jsx
import React, { useEffect, useState } from 'react'
import { useNavigate } from "react-router-dom"
import { toast, ToastContainer } from 'react-toastify'
import "./Write.css";

const Write = () => {
    var [title, settile] = useState("")
    var [desc, setdesc] = useState("")
    var [data, setdata] = useState([])
    var nav = useNavigate()

    async function adddata() {

        if (title.trim() === "" || desc.trim() === "") {
            toast.warn("Fill all the fields")
            return;
        }

        var a = await fetch("https://6927438e26e7e41498fda9dd.mockapi.io/blog", {
            method: "POST",
            headers: { "content-Type": "application/json" },
            body: JSON.stringify({ title, desc })
        })
        var b = await a.json()
        setdata(b)
        toast.success("Blog added")
        settile("")
        setdesc("")
        nav("/")
    }

    return (
        <div className="write-page page-with-sidebar">

            <ToastContainer position="top-right" />

            <div className="write-card">
                <h2 className="write-heading">Create a Story</h2>

                <input
                    type="text"
                    className="write-input"
                    placeholder="Enter title..."
                    value={title}
                    onChange={(e) => { settile(e.target.value) }}
                />

                <textarea
                    className="write-textarea"
                    placeholder="Write your story..."
                    value={desc}
                    onChange={(e) => { setdesc(e.target.value) }}
                />

                <button className="write-btn" onClick={adddata}>
                    Publish
                </button>
            </div>
        </div>
    )
}

export default Write
