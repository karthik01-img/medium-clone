// src/Home.jsx
import React, { useEffect, useState } from 'react'
import { ToastContainer, toast } from "react-toastify"
import { useNavigate } from "react-router-dom"
import { FaPencil } from "react-icons/fa6";
import Sidebar from './Sidebar';
import { CiBookmarkPlus } from "react-icons/ci";

import "./Home.css";

const Home = () => {

  var [data, setdata] = useState([]);
  var[search,setsearch] = useState("")
  var nav = useNavigate();

  async function fetchdata() {
    var a = await fetch("https://6927438e26e7e41498fda9dd.mockapi.io/blog");
    var b = await a.json();
    setdata(b);
  }

  useEffect(() => {
    fetchdata();
  }, []);

  function navfunc() {
    nav("/write");
  }

  async function addbookmark(myitem) {

    // ✅ STEP 1: Check for duplicate
    var check = await fetch("https://6927438e26e7e41498fda9dd.mockapi.io/library");
    var allbookmarks = await check.json();

    var exists = allbookmarks.find(x => x.id == myitem.id);

    if (exists) {
      toast.error("Already bookmarked!");
      return;
    }

    // ✅ STEP 2: Add new bookmark
    var c = await fetch("https://6927438e26e7e41498fda9dd.mockapi.io/library", {
      method: "POST",
      headers: { "content-Type": "application/json" },
      body: JSON.stringify(myitem)
    });

    if (c.ok) {
      toast.success("Added to bookmarks!");
    } else {
      toast.error("Failed to add to bookmark");
    }
  }

  return (
    <div className="home-page page-with-sidebar debug-outline">
<aside className="home-sidebar"><Sidebar/></aside>
      <ToastContainer position="top-right" />
      <div className="home-layout">
        <main className="home-main">
          <header className="home-header">
            <h2 className="home-title">Latest Stories</h2>
            <p className="home-sub">Thoughts, tutorials and ideas</p>
          <input id='searchid' type="text" value={search} placeholder='search here...' onChange={(e)=>{setsearch(e.target.value)}} />
          </header>

          <section className="stories-grid">
            {data.    filter((item) =>
            item.title.toLowerCase().includes(search.toLowerCase())
          ).map((item) => {
              return (
                <article className="story-card" key={item.id}>
                  <h3 className="story-title">{item.title}</h3>
                  <p className="story-desc">{item.desc.slice(0, 220)}{item.desc.length>220 ? "..." : ""}</p>
                  <div className="story-actions">
                    <button className="bookmark-btn" onClick={() => addbookmark(item)} aria-label="bookmark">
                      <CiBookmarkPlus />
                    </button>

                  </div>
                </article>
              );
            })}
          </section>
        </main>
      </div>

      <button className="pencil-fab" onClick={navfunc} aria-label="write">
        <FaPencil />
      </button>
    </div>
  )
}

export default Home;
