import { useState } from "react";
import PostPage from "../../Posts/PostPage";
import HomeHeader from "../Header/HomeHeader";
import ButtonMP from "./MyPost/Button/ButtMP";
import InptMP from "./MyPost/Input/InptMP";
import "./HomePosts.css"

const HomePosts = () => {
    const [myPost, setMyPost] = useState("");

    const ButtonMPClick = async () => {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const _response = await fetch("https://jsonplaceholder.typicode.com/posts", {
            method: "POST",
            headers: {
                "Content-type": "application/json; charset=UTF-8"
            },
            body: JSON.stringify({
                title: "My Post",
                body: myPost,
                userId: 101,
                id: 101
            })
        });
        setMyPost("");
    }

    const handleChangeLogInp = (e: React.ChangeEvent<HTMLInputElement>) => {
        setMyPost(e.target.value);
    }
    return (
        <>
            <div className="HomePost">
                <HomeHeader />
                <InptMP onChange={handleChangeLogInp} myPost={myPost} />
                <ButtonMP onClick={ButtonMPClick} />
                <PostPage />
            </div>
        </>
    )
}
export default HomePosts;