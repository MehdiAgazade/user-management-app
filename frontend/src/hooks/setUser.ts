import { useState } from "react";
import { IUser } from "@/types/userTypes";
import axios from "axios";

export const useUser = () => {

const [usersInfo, setUsersInfo] = useState<IUser>({
    userName: null,
    userFullName: null,
    userProfileImage: null
});

const setUserFullNameUserNameAndUserProfileImage = (value: any, key: any) => {
    setUsersInfo({
        ...usersInfo,
        [key]: value
    });
}

const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    const endpoint = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5050"

    e.preventDefault();

    const userData = new FormData(e.currentTarget)

    for (let key in usersInfo) {
        const value = usersInfo[key as keyof IUser]

        if (value !== null) {
            userData.append(key, value)
        }
    }
    //  console.log(Array.from(userData.entries()));

    axios.post(endpoint + "/users", userData, {
        headers: {
            "Content-Type": "multipart/form-data"
        }
    }).then((res) => {
        console.log(res);
        window.location.reload()
    }).catch((err) => {
        alert(err.response?.status === 500 ? "Şəkil 2 MB-dan böyük ola bilər və ya server xətası var" : err.message)
    })
}

return {
    handleSubmit,
    setUserFullNameUserNameAndUserProfileImage,
};
}
