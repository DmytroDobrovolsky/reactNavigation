import "./Inputs.css"
import type { InputsProps } from "../../../../Types/Types"

const Inputs = ({ user, onChange, dublicate, validInpt }: InputsProps) => {
    return (
        <div className="inputCont">
            <input
                name="firstName"
                placeholder="First name"
                type="text"
                value={user.firstName}
                onChange={onChange}
                className={`input ${user.firstName === "" ? "" : validInpt.firstName ? "valid" : "invalid"}`}
            />
            <p className="p"> Your First name must have min 3 symbol</p>
            <input
                name="lastName"
                placeholder="Last name"
                type="text"
                value={user.lastName}
                onChange={onChange}
                className={`input ${user.lastName === "" ? "" : validInpt.lastName ? "valid" : "invalid"}`}
            />
            <p className="p"> Your Last name must have min 3 symbol</p>
            <input
                name="email"
                placeholder="Email"
                type="email"
                value={user.email}
                onChange={onChange}
                className={`input ${user.email === "" ? "" : validInpt.email ? "valid" : "invalid"}`}
            />
            <p className="p"> Your email must look like min: "h@h.h"</p>
            <input
                name="password"
                placeholder="Password"
                type="password"
                value={user.password}
                onChange={onChange}
                className={`input ${user.password === "" ? "" : validInpt.password ? "valid" : "invalid"}`}
            />
            <p className="p"> Your password must have min 8 letter, 1 letter must be in uppercase</p>
            {dublicate && (
                <p className="error">
                    This email is used!
                </p>
            )}
        </div>
    );
};
export default Inputs;
