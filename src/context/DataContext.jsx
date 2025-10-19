// src/context/DataContext.jsx
import React, { createContext, useContext, useEffect, useState } from "react";
import { db } from "../firebase/config";
import { collection, onSnapshot } from "firebase/firestore";

const DataContext = createContext();
export const useData = () => useContext(DataContext);

export const DataProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loadingData, setLoadingData] = useState(true);

  useEffect(() => {
    const colRef = collection(db, "products");

    const unsub = onSnapshot(colRef, (snapshot) => {
      const items = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setProducts(items);
      setLoadingData(false);
    });

    return () => unsub();
  }, []);

  return (
    <DataContext.Provider value={{ products, loadingData }}>
      {children}
    </DataContext.Provider>
  );
};
