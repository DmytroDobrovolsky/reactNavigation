import type { InptsObj, ValidLogObj, UsersMap } from "../../../../Types/Types";
import { admin } from "../../Admin/logic/addAdminToUserObj";

const LogInValid = (logInInpt: InptsObj, setStatus: (v: boolean) => void) => {
    const validObj: ValidLogObj = {
        email: true,
        password: true
    }
    const trimEmail = logInInpt.email.trim();
    const trimPass = logInInpt.password.trim();
    const getUserObj = localStorage.getItem("userObj");

    if (getUserObj) {
        const parsedUserObj: UsersMap = JSON.parse(getUserObj);
        const parsedUser = parsedUserObj[trimEmail];
        if (parsedUser) {
            const validPass = parsedUser.password === trimPass;
            const validAdmin = admin.password === trimPass;
            setStatus(validAdmin);
            validObj.email = true;
            validObj.password = validPass;
        }
        if (!parsedUser) {
            validObj.email = false;
            validObj.password = false;
        }
    }
    return validObj;
}
export default LogInValid;