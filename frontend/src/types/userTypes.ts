export interface IUser {
    userName: string | null,
    userFullName: string | null,
    userProfileImage: File | null
}

export interface IUserData {
    _id: string,
    userName: string,
    userFullName: string,
    userProfileImage: string
}