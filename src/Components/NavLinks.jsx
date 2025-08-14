import React from "react";
import Logo from "../assets/ChatLogo.png";
import {
  RiArrowDownSLine,
  RiBardLine,
  RiChat1Line,
  RiFile4Line,
  RiFolderUserLine,
  RiNotificationLine,
  RiShutDownLine,
} from "react-icons/ri";
import { signOut } from "firebase/auth";
import { auth } from "../Utils/firebase";

const NavLinks = () => {
  const handleLogOut = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <section className="sticky lg:static top-0 flex items-center lg:items-start lg:justify-center h-[7vh] lg:h-[90vh] lg:w-25 py-8 pr-4 lg:py-0 bg-[#007AFF]/40 backdrop-blur-md rounded-t-2xl lg:rounded-t-none lg:rounded-l-2xl">
      <main className="flex lg:flex-col items-center lg:gap-10 justify-between lg:px-0 w-full">
        <div className="flex items-center justify-center">
          <span>
            <img
              className="lg:w-full lg:h-auto h-18 w-18 mt-2 ml-2 scale-111"
              src={Logo}
              alt="Chat Logo"
            />
          </span>
        </div>
        <ul className="flex lg:flex-col flex-row items-center justify-center gap-4">
          <li className="">
            <button className="lg:text-3xl text-xl outline-none cursor-pointer hover:scale-115 duration-150">
              <RiChat1Line />
            </button>
          </li>
          <li className="">
            <button className="lg:text-3xl text-xl outline-none cursor-pointer hover:scale-115 duration-150">
              <RiFolderUserLine />
            </button>
          </li>
          <li className="">
            <button className="lg:text-3xl text-xl outline-none cursor-pointer hover:scale-115 duration-150">
              <RiNotificationLine />
            </button>
          </li>
          <li className="">
            <button className="lg:text-3xl text-xl outline-none cursor-pointer hover:scale-115 duration-150">
              <RiFile4Line />
            </button>
          </li>
          <li className="">
            <button className="lg:text-3xl text-xl outline-none cursor-pointer hover:scale-115 duration-150">
              <RiBardLine />
            </button>
          </li>
          <li className="">
            <button
              onClick={handleLogOut}
              className="lg:text-3xl text-xl outline-none cursor-pointer hover:scale-115 duration-150"
            >
              <RiShutDownLine />
            </button>
          </li>
        </ul>
        <button className="lg:hidden block  text-xl outline-none cursor-pointer hover:scale-115 duration-150">
          <RiArrowDownSLine />
        </button>
      </main>
    </section>
  );
};

export default NavLinks;
