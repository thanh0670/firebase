import React, { useEffect, useState } from "react";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { db } from "../../firebase/config";
import Noavatar from "../../assets/images/Noavatar.jpg";

const HomePage = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const q = query(collection(db, "products"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setPosts(data);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="w-full flex flex-col items-center mt-5">
      {posts.map((post) => (
        <div
          key={post.id}
          className="w-[600px] bg-white shadow-md rounded-lg p-4 mb-6"
        >
          <div className="flex items-center gap-3 mb-3">
            <img
              src={post?.avatar || Noavatar}
              alt="avatar"
              className="w-[40px] h-[40px] rounded-full object-cover border"
            />

            <div className="text-sm font-semibold">{post.email}</div>
          </div>
          <div className="text-xl font-bold mb-2">{post.title}</div>
          <div className="text-gray-700">{post.content}</div>
          <div className="text-right text-xs text-gray-400 mt-2">
            {post.createdAt?.toDate().toLocaleString("vi-VN")}
          </div>
        </div>
      ))}
    </div>
  );
};

export default HomePage;
