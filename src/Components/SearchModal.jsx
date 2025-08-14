import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";
import { FaXmark } from "react-icons/fa6";
import { RiSearchLine } from "react-icons/ri";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../Utils/firebase";
import { Default_Img } from "../Utils/Constants";

const SearchModal = ({ startChat }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [users, setUsers] = useState([]);
  const [searchError, setSearchError] = useState("");

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => {
    setIsModalOpen(false);
    setSearchTerm("");
    setSearchError("");
    setUsers([]);
  };

  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      setSearchError("Please enter something to search.");
      setUsers([]);
      return;
    }

    try {
      const normalizedSearchTerm = searchTerm.toLowerCase();

      const q = query(
        collection(db, "users"),
        where("username", ">=", normalizedSearchTerm),
        where("username", "<=", normalizedSearchTerm + "\uf8ff")
      );

      const querySnapShot = await getDocs(q);

      const foundUsers = [];
      querySnapShot.forEach((doc) => {
        foundUsers.push(doc.data());
      });

      setUsers(foundUsers);

      if (foundUsers.length === 0) {
        setSearchError("No user found with that username.");
      } else {
        setSearchError("");
      }
    } catch (error) {
      console.error("Error during search:", error);
      setSearchError("Something went wrong. Please try again.");
    }
  };

  return (
    <div>
      <button onClick={openModal} className="outline-none cursor-pointer">
        <RiSearchLine />
      </button>

      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex justify-center items-center bg-black/50 rounded-2xl">
          <div className="relative p-4 w-full max-w-md">
            <div className="relative bg-[#ffffff]/90 w-[100%] rounded-2xl shadow-2xl">
              <div className="flex items-center justify-between p-4 lg:p-5 border-b-2">
                <h3 className="text-2xl font-semibold">Search Chat</h3>
                <button
                  onClick={closeModal}
                  className="text-xl outline-none cursor-pointer"
                >
                  <FaXmark />
                </button>
              </div>
              <div className="p-4 lg:p-5">
                <div className="space-y-4">
                  <div className="flex flex-col w-full px-2 py-6 gap-2">
                    <div className="flex gap-4">
                      <input
                        onChange={(e) => setSearchTerm(e.target.value)}
                        type="text"
                        value={searchTerm}
                        className="border rounded-lg w-full p-1 placeholder:text-gray-800 outline-none"
                        placeholder="Search..."
                      />
                      <button
                        onClick={handleSearch}
                        className="cursor-pointer outline-none"
                      >
                        <FaSearch />
                      </button>
                    </div>
                    {searchError && (
                      <p className="text-red-600 text-sm font-medium mt-1">
                        {searchError}
                      </p>
                    )}
                  </div>

                  {/* Optional: Show found users (for debugging or listing) */}
                  {users.length > 0 && (
                    <div className="flex flex-col gap-2 max-h-[300px] overflow-y-auto px- custom-scrollbar">
                      {users.map((user, index) => (
                        <div
                          onClick={() => {
                            console.log(user);
                            startChat(user);
                            closeModal();
                          }}
                          key={index}
                          className="flex items-center gap-4 p-3 bg-white/90 hover:bg-white transition duration-200 rounded-xl shadow-sm border border-gray-200"
                        >
                          <img
                            className="w-11 h-11 rounded-full object-cover border border-gray-300"
                            src={user.image || Default_Img}
                            alt="User"
                          />
                          <div className="flex flex-col items-start">
                            <h2 className="text-base font-semibold text-gray-800">
                              {user.fullName}
                            </h2>
                            <p className="text-sm text-gray-500">
                              @{user.username}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchModal;
