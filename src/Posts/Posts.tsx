import "./Posts.css";
import { useEffect, useState } from "react";

type PostsData = {
  id: number;
  title: string;
};

export default function Posts() {
  const [posts, setPosts] = useState<PostsData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    const load = async () => {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts?_limit=5",
        );
        if (response.ok) {
          const data: PostsData[] = await response.json();
          setPosts(data);
        } else {
          throw new Error(response.status.toString());
        }
      } catch (e) {
        if (e instanceof Error) {
          setError(e.message);
        }
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);
  return (
    <>
      {loading && <p>Загрузка...</p>}
      {!error ? (
        <ul className="posts__list">
          {posts.map((post) => (
            <li key={post.id}>{post.title}</li>
          ))}
        </ul>
      ) : (
        <p>Ошибка: {error}</p>
      )}
    </>
  );
}
