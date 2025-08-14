import React, { useRef, useEffect, useState, useMemo } from "react";
import { Default_Img } from "../Utils/Constants";
import { RiSendPlaneFill } from "react-icons/ri";
import { formatTimestamp } from "../Utils/formatTimestamp";
import { auth, listenForMessages, sendMessage } from "../Utils/firebase";

const ChatBox = ({ selectedUser }) => {
  const [messages, setMessages] = useState([]);
  const [messageText, setMessageText] = useState("");
  const senderEmail = auth?.currentUser?.email;
  const scrollRef = useRef(null);

  const chatId =
    auth?.currentUser?.uid < selectedUser?.uid
      ? `${auth?.currentUser?.uid}-${selectedUser?.uid}`
      : `${selectedUser?.uid}-${auth?.currentUser?.uid}`;

  const user1 = auth?.currentUser;
  const user2 = selectedUser;

  useEffect(() => {
    if (!chatId) return;
    listenForMessages(chatId, setMessages);
  }, [chatId]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const sortedMessages = useMemo(() => {
    return [...messages].sort((a, b) => {
      const aTime = a?.timestamp?.seconds || 0;
      const bTime = b?.timestamp?.seconds || 0;
      return aTime - bTime;
    });
  }, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!messageText.trim()) return;
    sendMessage(messageText, chatId, user1?.uid, user2?.uid);
    setMessageText("");
  };

  if (!selectedUser) {
    return (
      <div className="w-full h-[90vh] flex flex-col items-center justify-center text-gray-700 text-lg bg-white/20">
        <p>Please select a user to start chatting 💬</p>
      </div>
    );
  }

  return (
    <section className="w-full flex flex-col h-[90vh] overflow-hidden">
      {/* Header */}
      <header className="w-full p-5 border-b sticky">
        <main className="flex items-center gap-2">
          <img
            className="w-12 h-12 object-cover rounded-full"
            src={selectedUser?.image || Default_Img}
            alt="User"
          />
          <div>
            <h3 className="font-semibold text-lg">
              {selectedUser?.fullName || "Default Name"}
            </h3>
            <p className="text-sm">
              @{selectedUser?.username || "DefaultUser"}
            </p>
          </div>
        </main>
      </header>

      {/* Chat + Input */}
      <main className="flex flex-col h-full pb-5">
        {/* Scrollable messages */}
        {/* Scrollable messages */}
        <section
          ref={scrollRef}
          className="flex-1 px-3 pt-5 pb-16 overflow-y-auto custom-scroolbar"
        >
          {sortedMessages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-700 text-sm">
              <p>Send a "Hi" to start a conversation 👋</p>
            </div>
          ) : (
            <div className="space-y-1">
              {sortedMessages?.map((msg, index) => (
                <div key={index} className="mb-2">
                  {msg?.sender === senderEmail ? (
                    <div className="flex justify-end">
                      <div className="bg-blue-300 text-black px-4 py-2 rounded-3xl rounded-br-none shadow-sm break-words max-w-[70%] relative">
                        <p className="text-sm py-1 pl-1 pr-14 pb-[8px]">
                          {msg?.text}
                        </p>
                        <span className="absolute bottom-1 right-2 text-[10px] text-gray-800">
                          {formatTimestamp(msg?.timestamp)}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="flex justify-start">
                      <div className="bg-[#007AFF] text-white px-4 py-2 rounded-3xl rounded-bl-none shadow-sm break-words max-w-[70%] relative">
                        <p className="text-sm py-1 pl-1">{msg?.text}</p>
                        <span className="absolute bottom-1 right-2 text-[10px] text-gray-200">
                          {formatTimestamp(msg?.timestamp)}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Input */}
        <div className="sticky bottom-0 px-3">
          <form
            onSubmit={handleSendMessage}
            className="flex items-center justify-between bg-white rounded-full p-3 shadow-lg"
          >
            <input
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              className="h-full outline-none w-full placeholder:text-gray-500"
              type="text"
              placeholder="Type your message..."
            />
            <button
              type="submit"
              className="bg-[#007AFF] rounded-full w-8 h-8 flex items-center justify-center p-2 cursor-pointer"
            >
              <RiSendPlaneFill color="white" />
            </button>
          </form>
        </div>
      </main>
    </section>
  );
};

export default ChatBox;
