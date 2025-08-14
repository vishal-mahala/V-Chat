import ChatBox from "./Components/ChatBox";
import ChatList from "./Components/ChatList";
import NavLinks from "./Components/NavLinks";
import Login from "./Components/Login";
import { auth } from "./Utils/firebase";
import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";

const App = () => {
  const [user, setUser] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    const currentUser = auth.currentUser;
    if (currentUser) {
      setUser(currentUser);
    }

    const unsubscribe = auth.onAuthStateChanged((user) => {
      setUser(user);
    });

    return () => unsubscribe();
  }, []);
  return (
    <div className="items-center">
      {user ? (
        <div className="flex lg:flex-row flex-col lg:items-start w-9/10 my-5 lg:my-8 mx-auto justify-between rounded-2xl bg-[#007AFF]/30 backdrop-blur-md">
          <NavLinks />
          <ChatList setSelectedUser={setSelectedUser} />
          <ChatBox selectedUser={selectedUser} />
        </div>
      ) : (
        <div>
          <Login />
        </div>
      )}
    </div>
  );
};

export default App;
