// src/Library.jsx
import React, { useEffect, useState } from 'react'
import Sidebar from './Sidebar'
import { toast, ToastContainer } from 'react-toastify'
import "./Library.css";

const Library = () => {
    var[data,setdata]=useState([])

    async function fetchdata(){
        var a= await fetch("https://6927438e26e7e41498fda9dd.mockapi.io/library")
        var b= await a.json()
        setdata(b)
    }

    useEffect(()=>{
        fetchdata()
    },[])

    async function removebookmark(myitem) {
        var res = await fetch(`https://6927438e26e7e41498fda9dd.mockapi.io/library/${myitem.id}`, {
            method: "DELETE"
        });

        if (res.ok) {
            toast.success("Bookmark removed");
            fetchdata()  // refresh list (optional)
        } else {
            toast.error("Failed to remove bookmark");
        }
    }

  return (
      <div className="library-page page-with-sidebar">
        <aside className="library-sidebar"><Sidebar/></aside>

        <ToastContainer position="top-right" />
        <div className="library-layout">
            <main className="library-main">
                <h2 className="lib-heading">Your Bookmarks</h2>
                <div className="lib-grid">
                    {data.length===0 && <p className="lib-empty">No bookmarks yet. Add some from the stories.</p>}
                    {data.map((item)=>{return(
                        <article className="lib-card" key={item.id}>
                            <div className="lib-card-body">
                                <h3 className="lib-title">{item.title}</h3>
                                <p className="lib-desc">{item.desc.slice(0,200)}{item.desc.length>200 ? "..." : ""}</p>
                            </div>
                            <div className="lib-actions">
                                <button className="lib-remove" onClick={() => removebookmark(item)}>Remove bookmark</button>
                            </div>
                        </article>
                    )})}
                </div>
            </main>
        </div>
    </div>
  )
}

export default Library;
