import { getUserData } from "../../../../Types/Types";

const GetUsersPosts = async () => {
    try {
        const resp = await fetch(`https://jsonplaceholder.typicode.com/posts`);
        const data: getUserData | undefined = await resp.json();
        return data;
    } catch (error) {
        console.error("Cant get users posts", error);
    }
}
export default GetUsersPosts;
