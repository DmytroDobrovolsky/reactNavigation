import PeopleIcon from '@mui/icons-material/People';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import CheckroomIcon from '@mui/icons-material/Checkroom';
import LogoutIcon from '@mui/icons-material/Logout';
import PostAddIcon from '@mui/icons-material/PostAdd';
import { useNavigate } from "react-router-dom";
import "./HomeHeader.css"

const HomeHeader = () => {
    const navigate = useNavigate();

    const leaveButtClick = () => {
        navigate("/LogIn");
    }

    const contactsButtClick = () => {
        navigate("/ContactsPage");
    }

    const homePostsClick = () => {
        navigate("/HomePosts");
    }

    return (
        <div className='HomeHeader'>
            <button className="buttonHeader" onClick={homePostsClick}>
                <PostAddIcon />
                Posts</button>
            <button className="buttonHeader" onClick={contactsButtClick}>
                <PeopleIcon />
                Contacts</button>
            <button className="buttonHeader">
                <ShoppingCartIcon />
                Shop</button>
            <button className="buttonHeader">
                <CheckroomIcon />
                Clothes</button>
            <button className="buttonHeader" onClick={leaveButtClick}>
                <LogoutIcon />
                Log out</button>
        </div>
    )
}
export default HomeHeader;
