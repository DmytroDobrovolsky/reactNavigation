import { AdminParams } from "../../../../Types/Types";

export const admin: AdminParams = {
    firstName: "Admin",
    lastName: "Admin",
    email: "admin@admin.com",
    password: "adminLog"
}

const addAdminToUserObj = () => {
    const key = admin.email
    const userObj = {
        [key]: admin
    };
    localStorage.setItem("userObj", JSON.stringify(userObj));
    return admin;
}
export default addAdminToUserObj;

