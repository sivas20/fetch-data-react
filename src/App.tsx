import { useState } from "react";

interface PostSchema {
  userId: number;
  id: number;
  title: string;
  body: string;
}
export default function App() {
  // const [count, setcount] = useState(0);
  const [posts, setposts] = useState<PostSchema[]>([]);
  const [loading, setloading] = useState<boolean>(false);
  const [err, seterr] = useState<string>("");

  async function handlePosts() {
    setloading(true);
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts");
      const data: PostSchema[] = await res.json();
      setposts(data);
    } catch (e: unknown) {
      if (e instanceof Error) {
        console.error(e.message);
        seterr(e.message);
      } else {
        seterr("An unknown error occurred");
      }
    } finally {
      setloading(false);
    }
  }
  return (
    <>
      {/* <h1>React App</h1>
    <p>count is {count}</p>
    <button className="rounded-lg bg-green-500 text-white p-4" onClick={()=>setcount((c)=>c + 1)}>click me</button> */}

      <div className="flex justify-center">
        <div className="flex-col mt-8">
          <h1 className="text-4xl font-bold mb-4">Fetching data from server</h1>
          <div className="flex justify-center mt-6">
            <button
              className="self-center bg-blue-500 text-white text-xl px-4 py-2 rounded-lg"
              onClick={handlePosts}
            >
              Fetch data
            </button>
          </div>
          <div className="flex justify-center mt-6">
            <p className="text-xl">{loading ? "Loading....." : ""}</p>
            {err != "" ? (
              <span className="rounded-xl font-bold bg-red-500 text-white p-2 px-4">
                Server Error!
              </span>
            ) : null}
          </div>
          <div>
            {posts.map((p) => (
              <div key={p.id} className="text-lg rounded-xl bg-blue-50 shadow-md shadow-blue-100 my-3 max-w-200 px-4 py-2">
                <h1 className="font-bold text-xl mt-2">{p.title}</h1>
                <p>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
