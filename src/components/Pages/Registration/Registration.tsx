import "./Registration.css"
import EditIcon from '@mui/icons-material/Edit';
import Inputs from './Inputs/Inputs';
import InputsVal from './Logic/InputsVal';
import ToLocalSave from './Logic/SaveToLocal';
import RegistButt from './Buttons/RegistButt';
import type { User, validInpts } from "./../../../Types/Types";
import { useEffect, useState } from 'react';
import { useNavigate } from "react-router-dom";
import LogAd from "../Admin/logic/addAdminToUserObj";

const Registration = () => {
    const [user, setUser] = useState<User>({ firstName: "", lastName: "", email: "", password: "" });
    const [validInpt, setValidInpt] = useState<validInpts>({ firstName: true, lastName: true, email: true, password: true });
    const [dublicate, setDublicate] = useState(false);
    const navigate = useNavigate();

    const saveUserToLocalStorage = () => {
        const validUser = InputsVal(user, setValidInpt);
        if (validUser) {
            const clearInput = ToLocalSave(validUser, setDublicate, navigate);
            if (clearInput === true) {
                setUser({ firstName: "", lastName: "", email: "", password: "" });
                setValidInpt({ firstName: true, lastName: true, email: true, password: true });
                setDublicate(false);
            }
        }
    };

    const handleChangeRegInp = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setUser(prev => ({ ...prev, [name]: value }));
    };

    useEffect(() => {
        LogAd();
    }, []);

    return (
        <>
            <div className='Registration'>
                <div className='contForH1Icon'>
                    <h1 className='h1'>Registration</h1>
                    <EditIcon className='iconReg' />
                </div>
                <Inputs user={user} onChange={handleChangeRegInp} validInpt={validInpt} dublicate={dublicate} />
                <RegistButt onClick={saveUserToLocalStorage} ></RegistButt>
            </div>
        </>
    )
}
export default Registration;