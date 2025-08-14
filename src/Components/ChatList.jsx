import React, { useEffect, useMemo, useState } from "react";
import { RiMore2Fill } from "react-icons/ri";
import SearchModal from "./SearchModal";
import { Default_Img } from "../Utils/Constants";
import { formatTimestamp } from "../Utils/formatTimestamp";
import { listenForChats, auth } from "../Utils/firebase";

const ChatList = ({ setSelectedUser }) => {
  const [chats, setChats] = useState([]);

  useEffect(() => {
    const unsubscribe = listenForChats(setChats);
    return () => unsubscribe();
  }, []);

  const sortedChats = useMemo(() => {
    return [...chats].sort((a, b) => {
      const aTime = a?.lastMessageTimestamp?.seconds || 0;
      const bTime = b?.lastMessageTimestamp?.seconds || 0;
      return bTime - aTime;
    });
  }, [chats]);

  const startChat = (user) => {
    setSelectedUser(user);
  };

  return (
    <section className="relative flex flex-col items-start bg-[#007AFF]/20 w-full lg:w-100 h-[90vh] border-r">
      {/* Header */}
      <header className="p-5 flex justify-between w-full items-center border-b border-black">
        <main className="flex gap-2 items-center">
          <img
            className="lg:w-12 lg:h-12 w-7 h-7 rounded-full"
            src={Default_Img}
            alt="Default Image"
          />
          <span>
            <h3 className="font-semibold text-lg">You</h3>
            <p className="text-xs">{auth.currentUser?.email}</p>
          </span>
        </main>
        <button className="cursor-pointer outline-none">
          <RiMore2Fill />
        </button>
      </header>

      {/* Messages Header */}
      <div className="w-full p-2">
        <header className="flex items-center justify-between">
          <h3>Messages ({chats?.length})</h3>
          <div className="outline-none">
            <SearchModal startChat={startChat} />
          </div>
        </header>
      </div>

      {/* Chat List */}
      <main className="flex flex-col items-start pt-2 w-full overflow-y-scroll [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        {sortedChats?.map((chat) => (
          <button
            key={chat?.id}
            onClick={() =>
              startChat(
                chat?.users?.find((u) => u?.email !== auth.currentUser?.email)
              )
            }
            className="flex items-start justify-between w-full p-3 border-b border-gray-500 outline-none"
          >
            {chat?.users
              ?.filter((user) => user?.email !== auth.currentUser?.email)
              ?.map((user) => (
                <div key={user?.email} className="flex flex-1">
                  {/* Left Section */}
                  <img
                    className="lg:w-12 lg:h-12 w-7 h-7 rounded-full"
                    src={user?.image || Default_Img}
                    alt="User"
                  />
                  <span className="flex flex-col items-start ml-2 flex-1">
                    <h2 className="font-semibold text-md">
                      {user?.fullName || "DefaultName"}
                    </h2>
                    <p className="text-[13px] text-gray-600 truncate w-[150px] text-left">
                      {chat?.lastMessage}
                    </p>
                  </span>

                  {/* Right Timestamp */}
                  <p className="text-[11px] shrink-0 ml-2">
                    {formatTimestamp(chat?.lastMessageTimestamp)}
                  </p>
                </div>
              ))}
          </button>
        ))}
      </main>
    </section>
  );
};

export default ChatList;
