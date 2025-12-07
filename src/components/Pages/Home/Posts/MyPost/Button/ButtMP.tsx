import { ButtonProps } from "../../../../../../Types/Types";
import "./ButtonMP.css"
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';

const ButtonMP = ({ onClick }: ButtonProps) => {

    return (
        <div className="buttonContMP">
            <button type="button" className="buttonMP" onClick={onClick} ><RocketLaunchIcon sx={{ fontSize: 25 }} color="primary" /></button>
        </div>
    )
}
export default ButtonMP;

