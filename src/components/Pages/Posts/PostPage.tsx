import GetUsersPosts from "./Logic/GetUsersPosts";
import { useEffect, useState } from "react";
import "./PostPage.css"
import { UsersPosts } from "../../../Types/Types";

const PostPage = () => {
  const [posts, setPosts] = useState<UsersPosts[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPosts = async () => {
      const data = await GetUsersPosts();
      if (data) {
        try {
          setPosts(data);
        } catch (err) {
          setError("Не вдалося завантажити пости");
        }
      }
    };
    fetchPosts();
  }, []);

  if (error) return <p>{error}</p>;
  return (
    <div className="postPage" >
      <h2 className="h1Post">Posts</h2>
      <div className="postsCont">
        {posts.slice(0, 10).map((post) => (
          <div className="posts" key={post.id}>
            <h3 className="pstTitle">Title: {post.title}</h3>
            <img className="postImg" src={`https://picsum.photos/200/200?random=${post.id}`} alt="post" />
            <p className="pID">User ID: {post.userId}</p>
            <p className="pBody">{post.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PostPage;
