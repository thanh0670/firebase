// src/context/AuthContext.jsx
import React, { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth, db } from "../firebase/config";
import { doc, getDoc, onSnapshot } from "firebase/firestore";

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);

      if (currentUser) {
        const userDocRef = doc(db, "users", currentUser.uid);

        // Lấy data lần đầu
        const snap = await getDoc(userDocRef);
        if (snap.exists()) setUserData(snap.data());

        // Lắng nghe realtime
        const unsubscribeSnapshot = onSnapshot(userDocRef, (docSnap) => {
          setUserData(docSnap.data());
        });

        // ✅ KHÔNG return ở đây nữa
      } else {
        setUserData(null);
      }

      // ✅ Luôn đặt loading = false khi Firebase đã kiểm tra xong trạng thái đăng nhập
      setLoading(false);
    });

    return () => unsubscribeAuth();
  }, []);

  return (
    <AuthContext.Provider value={{ user, userData, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
