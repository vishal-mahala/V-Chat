// 🔥 Firebase SDKs
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import {
  addDoc,
  collection,
  doc,
  getDoc,
  getFirestore,
  onSnapshot,
  serverTimestamp,
  setDoc,
  updateDoc,
  query,
  orderBy,
} from "firebase/firestore";

// ✅ Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyAVEmc9oaNYg9InqgCIF8N2H-uZM8id780",
  authDomain: "vchat-s.firebaseapp.com",
  projectId: "vchat-s",
  storageBucket: "vchat-s.firebasestorage.app",
  messagingSenderId: "1067291617962",
  appId: "1:1067291617962:web:b84ccb471b7eccec153ed3",
  measurementId: "G-NK81JRB3P3",
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);

// Analytics only if browser
let analytics;
if (typeof window !== "undefined") {
  analytics = getAnalytics(app);
}

const auth = getAuth(app);
const db = getFirestore(app);

// ✅ Listen for real-time chat updates
export const listenForChats = (setChats) => {
  const chatsRef = collection(db, "chats");

  const unsubscribe = onSnapshot(chatsRef, (snapshot) => {
    const chatList = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    const currentEmail = auth.currentUser?.email;
    if (!currentEmail) return;

    const filteredChats = chatList.filter((chat) =>
      chat?.users?.some((user) => user?.email === currentEmail)
    );

    setChats(filteredChats);
  });

  return unsubscribe;
};

// ✅ Send message and update/create chat
export const sendMessage = async (messageText, chatId, user1, user2) => {
  if (!messageText.trim()) return;

  const chatRef = doc(db, "chats", chatId);

  const user1Doc = await getDoc(doc(db, "users", user1));
  const user2Doc = await getDoc(doc(db, "users", user2));

  const user1Data = user1Doc.data();
  const user2Data = user2Doc.data();

  const chatDoc = await getDoc(chatRef);

  if (!chatDoc.exists()) {
    await setDoc(chatRef, {
      users: [user1Data, user2Data],
      lastMessage: messageText,
      lastMessageTimestamp: serverTimestamp(),
    });
  } else {
    await updateDoc(chatRef, {
      lastMessage: messageText,
      lastMessageTimestamp: serverTimestamp(),
    });
  }

  const messageRef = collection(db, "chats", chatId, "messages");

  await addDoc(messageRef, {
    text: messageText,
    sender: auth.currentUser.email,
    timestamp: serverTimestamp(),
  });
};

// ✅ Listen for ordered messages
export const listenForMessages = (chatId, setMessages) => {
  const chatRef = collection(db, "chats", chatId, "messages");
  const q = query(chatRef, orderBy("timestamp", "asc"));

  onSnapshot(q, (snapshot) => {
    setMessages(snapshot.docs.map((doc) => doc.data()));
  });
};

export { auth, db };
