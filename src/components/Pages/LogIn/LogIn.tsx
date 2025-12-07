import "./LogIn.css";
import KeyIcon from '@mui/icons-material/Key';
import LogButt from "./Buttons/LogButt";
import SaveBtn from "./Buttons/SaveBtn";
import LogInValid from './Logic/LogInValid';
import SaveUser from './Logic/SaveUser';
import type { InptsObj, ValidLogInp } from "./../../../Types/Types";
import { useEffect, useState } from 'react'
import { useNavigate } from "react-router-dom";
import AddSavedUser from "./Logic/AddSavedUser";
import setAdmStatus from "../Admin/logic/setAdmStatus";

const LogIn = () => {
  const [logInInpt, setLogInInpts] = useState<InptsObj>({ email: "", password: "" });
  const [validLogInp, setValidLogInp] = useState<ValidLogInp>({ email: true, password: true });
  const [savedUserDublic, setSavedUserDublic] = useState(true);
  const [status, setStatus] = useState(false);
  const navigate = useNavigate();

  const addSavedUs = () => {
    const user = AddSavedUser();
    if (user) {
      setLogInInpts({ email: user.email, password: user.password });
    }
  }

  const saveUserInfo = () => {
    const savedUser = SaveUser(logInInpt);
    if (savedUser === null) {
      setSavedUserDublic(false);
    }
    else {
      setSavedUserDublic(true);
    }
  }

  const validLogInInpts = () => {
    const validInputs = LogInValid(logInInpt, setStatus);
    setValidLogInp(validInputs);
    if (validInputs.email === true && validInputs.password === true) {
      navigate("/HomePosts");
      setLogInInpts({ email: "", password: "" });
      setValidLogInp({ email: true, password: true });
      setSavedUserDublic(true);
    }
  };

  const handleChangeLogInp = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setLogInInpts(prev => ({ ...prev, [name]: value }));
  }

  useEffect(() => {
    addSavedUs();
  }, []);

  useEffect(() => {
    setAdmStatus(status);

  }, [status]);

  return (
    <div className="logIn">
      <div className="contForH1Icon">
        <h1 className="h1LogIn">Log In</h1>
        <KeyIcon className="keyIcon" />
      </div>
      <form>
        <div className="inputsCont">
          <input
            name="email"
            type="email"
            placeholder="Email"
            className={`input ${logInInpt.email === "" ? "" : validLogInp.email ? "valid" : "invalid"}`}
            value={logInInpt.email}
            onChange={handleChangeLogInp}
          />
          <p > Write your email</p>
          <input
            name="password"
            type="password"
            placeholder="Password"
            className={`input ${logInInpt.password === "" ? "" : validLogInp.password ? "valid" : "invalid"}`}
            value={logInInpt.password}
            onChange={handleChangeLogInp}
          />
          <p> Write your password</p>
        </div >
      </form>
      <div className="groupCont">
        <div className="errorCont">
          {((!validLogInp.email && logInInpt.email !== "") || (!validLogInp.password && logInInpt.password !== "")) && (<p className="errorP"> Wrong password, or email</p>)}
          {(!savedUserDublic) && (<p className="errorP"> This user saved</p>)}
        </div>
        <div className="btnContLogIn">
          <LogButt onClick={validLogInInpts}></LogButt>
          <SaveBtn onClick={saveUserInfo}></SaveBtn>
        </div>
      </div>
    </div>
  );
};
export default LogIn;