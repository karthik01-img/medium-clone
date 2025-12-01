// src/Stories.jsx
import React, { useState, useEffect } from 'react'
import Sidebar from './Sidebar'
import "./Stories.css";
import { ToastContainer, toast } from 'react-toastify';

const Stories = () => {
    var [data, setData] = useState([]);
    var [open, setOpen] = useState(false);
    var [active, setActive] = useState(null);

    var [editMode, setEditMode] = useState(false);
    var [editTitle, setEditTitle] = useState("");
    var [editDesc, setEditDesc] = useState("");

    async function fetchData() {
        var result = await fetch("https://6927438e26e7e41498fda9dd.mockapi.io/blog");
        var myResult = await result.json();
        setData(myResult);
    }

    useEffect(() => {
        fetchData();
    }, []);

    function openStory(item) {
        setActive(item);
        setOpen(true);
        setEditMode(false);
        setEditTitle(item.title);
        setEditDesc(item.desc);
    }

    function closeModal() {
        setOpen(false);
        setActive(null);
        setEditMode(false);
    }

    // ✅ DELETE FUNCTION (Corrected)
    async function deleteBlog(id) {
        const res = await fetch(`https://6927438e26e7e41498fda9dd.mockapi.io/blog/${id}`, {
            method: "DELETE"
        });

        if (res.ok) {
            toast.success("Blog deleted");
            fetchData(); // refresh everywhere
            closeModal();
        } else {
            toast.error("Failed to delete blog");
        }
    }

    // ✅ UPDATE FUNCTION
    async function updateBlog(id) {
        if (editTitle.trim() === "" || editDesc.trim() === "") {
            toast.warn("Fields cannot be empty");
            return;
        }

        var res = await fetch(`https://6927438e26e7e41498fda9dd.mockapi.io/blog/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                title: editTitle,
                desc: editDesc
            })
        });

        if (res.ok) {
            toast.success("Blog updated");
            fetchData();  // refresh everywhere
            closeModal();
        } else {
            toast.error("Failed to update blog");
        }
    }

    return (
        <div className="stories-page page-with-sidebar">
            <ToastContainer />

            <div className="stories-layout">
                <aside className="stories-sidebar"><Sidebar /></aside>

                <main className="stories-main">
                    <h2 className="stories-heading">Stories</h2>

                    <div className="stories-grid">
                        {data.map((item) => (
                            <article
                                key={item.id}
                                className="stories-card"
                                onClick={() => openStory(item)}
                            >
                                <h3 className="s-title">
                                    {item.title.split(" ").slice(0, 6).join(" ")}
                                </h3>
                                <p className="s-excerpt">
                                    {item.desc.split(" ").slice(0, 18).join(" ")}...
                                </p>
                            </article>
                        ))}
                    </div>
                </main>
            </div>

            {open && active && (
                <div className="modal-overlay" onClick={closeModal}>
                    <div
                        className="modal-card"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button className="modal-close" onClick={closeModal}>✕</button>

                        {/* VIEW MODE */}
                        {!editMode && (
                            <>
                                <h2 className="modal-title">{active.title}</h2>
                                <p className="modal-desc">{active.desc}</p>

                                <div className="modal-actions">
                                    <button
                                        className="delete-btn"
                                        onClick={() => deleteBlog(active.id)}
                                    >
                                        Delete
                                    </button>

                                    <button
                                        className="update-btn"
                                        onClick={() => setEditMode(true)}
                                    >
                                        Edit
                                    </button>
                                </div>
                            </>
                        )}

                        {/* EDIT MODE */}
                        {editMode && (
                            <div className="edit-section">
                                <h2 className="modal-title">Edit Blog</h2>

                                <input
                                    className="edit-input"
                                    value={editTitle}
                                    onChange={(e) => setEditTitle(e.target.value)}
                                />

                                <textarea
                                    className="edit-textarea"
                                    value={editDesc}
                                    onChange={(e) => setEditDesc(e.target.value)}
                                />

                                <div className="modal-actions">
                                    <button
                                        className="save-btn"
                                        onClick={() => updateBlog(active.id)}
                                    >
                                        Save Changes
                                    </button>

                                    <button
                                        className="cancel-btn"
                                        onClick={() => setEditMode(false)}
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Stories;
