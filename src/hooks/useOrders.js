// src/hooks/useOrders.js
import { useState, useEffect } from "react";
import {
  collection, addDoc, updateDoc, deleteDoc, doc,
  onSnapshot, query, orderBy, serverTimestamp,
} from "firebase/firestore";
import { db } from "../lib/firebase";

export function useOrders() {
  const [orders, setOrders] = useState([]);
  const [returns, setReturns] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, "orders"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snap) => {
      setOrders(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      setLoading(false);
    });
    return unsub;
  }, []);

  useEffect(() => {
    const q = query(collection(db, "returns"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snap) => {
      setReturns(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return unsub;
  }, []);

  const addOrder = (data) =>
    addDoc(collection(db, "orders"), { ...data, createdAt: serverTimestamp(), cancelled: false });

  const updateOrder = (id, data) =>
    updateDoc(doc(db, "orders", id), data);

  const cancelOrder = (id) =>
    updateDoc(doc(db, "orders", id), { cancelled: true });

  const deleteOrder = (id) =>
    deleteDoc(doc(db, "orders", id));

  const addReturn = (data) =>
    addDoc(collection(db, "returns"), { ...data, createdAt: serverTimestamp() });

  const deleteReturn = (id) =>
    deleteDoc(doc(db, "returns", id));

  return { orders, returns, loading, addOrder, updateOrder, cancelOrder, deleteOrder, addReturn, deleteReturn };
}
