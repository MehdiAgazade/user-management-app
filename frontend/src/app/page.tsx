"use client"

import { useUser } from "@/hooks/setUser";
import { IUserData } from "@/types/userTypes";
import axios from "axios";
import { useEffect, useState } from "react";

const Page = () => {
    const { setUserFullNameUserNameAndUserProfileImage, handleSubmit } = useUser();
    const [user, setUser] = useState<IUserData[]>([])
    const [editId, setEditId] = useState<string | null>(null)
    const [formData, setFormData] = useState({ userName: "", userFullName: "" })

    const endpoint = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5050"

    useEffect(() => {
        axios.get(endpoint + "/users").then((res) => {
            setUser(res.data)
        })
    }, [])

    const editUserBtn = (item: IUserData) => {
        setEditId(item._id)
        setFormData({ userName: item.userName, userFullName: item.userFullName })
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleEditSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()

        axios.patch(endpoint + "/users/" + editId, formData).then((res) => {
            setUser((prev) => prev.map((item) => item._id === editId ? res.data.data : item))
            setEditId(null)
        })
    }

    const deleteUserBtn = (id: string) => {
        axios.delete(endpoint + "/users/" + id).then(() => {
            setUser((prev) => prev.filter((item) => item._id !== id))
            if (editId === id) setEditId(null)
        })
    }

    return (
        <main className="page-shell">
            <div className="ambient ambient-one" />
            <div className="ambient ambient-two" />

            <div className="dashboard">
                <section className="form-panel">
                    <div className="panel-topline">
                        <span className="panel-dot" />
                        <span className="panel-dot" />
                        <span className="panel-dot" />
                    </div>

                    <form onSubmit={handleSubmit} className="user-form">
                        <div className="form-field">
                            <input
                                type="text"
                                className="form-input"
                                placeholder="Enter Your FullName"
                                onChange={(e) => setUserFullNameUserNameAndUserProfileImage(e.target.value, "userFullName")}
                            />
                        </div>

                        <div className="form-field">
                            <input
                                type="text"
                                className="form-input"
                                placeholder="Enter Your UserName"
                                onChange={(e) => setUserFullNameUserNameAndUserProfileImage(e.target.value, "userName")}
                            />
                        </div>

                        <div className="file-field">
                            <input
                                className="file-input"
                                onChange={(e) => setUserFullNameUserNameAndUserProfileImage(e.target.files?.[0], "userProfileImage")}
                                type="file"
                            />
                        </div>

                        <button className="submit-button" type="submit">
                            Send Information
                            <span className="button-arrow">↗</span>
                        </button>
                    </form>
                </section>

                {editId && (
                    <section className="form-panel">
                        <form onSubmit={handleEditSubmit} className="user-form">
                            <input
                                className="form-input"
                                name="userFullName"
                                value={formData.userFullName}
                                onChange={handleChange}
                            />
                            <input
                                className="form-input"
                                name="userName"
                                value={formData.userName}
                                onChange={handleChange}
                            />
                            <button type="submit" className="submit-button">Save</button>
                            <button
                                type="button"
                                onClick={() => setEditId(null)}
                                className="col-span-full cursor-pointer text-[13px] text-[#b5aaff]"
                            >
                                Cancel
                            </button>
                        </form>
                    </section>
                )}

                <section className="users-section">
                    <div className="users-grid">
                        {
                            user.map(({ _id, userName, userFullName, userProfileImage }) => {
                                return <article className="user-card flex-wrap" key={_id}>
                                    <div className="card-image-wrap">
                                        <img src={endpoint + "/public/" + userProfileImage} alt="userProfileImage" />
                                    </div>
                                    <div className="user-details flex-1">
                                        <h2>{userFullName}</h2>
                                        <p>{userName}</p>
                                    </div>
                                    <div className="grid w-full grid-cols-2 gap-2.5 border-t border-white/10 pt-4">
                                        <button
                                            type="button"
                                            onClick={() => editUserBtn({ _id, userName, userFullName, userProfileImage })}
                                            className="min-h-10 cursor-pointer rounded-[13px] border border-white/10 bg-linear-to-r from-[#7765ef] to-[#9279ff] text-[13px] font-bold text-white shadow-lg shadow-[#705beb]/20 transition hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b5aaff]"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => deleteUserBtn(_id)}
                                            className="min-h-10 cursor-pointer rounded-[13px] border border-[#a3adcd]/15 bg-[#070b17]/60 text-[13px] font-bold text-[#b5aaff] transition hover:-translate-y-0.5 hover:border-[#9784ff]/80 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b5aaff]"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                    <span className="card-accent" />
                                </article>
                            })
                        }
                    </div>
                </section>
            </div>
        </main>
    )
}

export default Page;