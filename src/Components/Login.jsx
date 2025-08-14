import React, { useState } from "react";
import { auth, db } from "../Utils/firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

const Login = () => {
  const [signInForm, setSignInForm] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  const [userData, setUserData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const handleChangeUserData = (e) => {
    const { name, value } = e.target;

    setUserData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleAuth = async () => {
    setErrorMsg(""); // Clear previous error

    try {
      if (!signInForm) {
        // Sign Up
        const userCredential = await createUserWithEmailAndPassword(
          auth,
          userData.email,
          userData.password
        );
        const user = userCredential.user;
        console.log("User signed up:", user);

        const userDocRef = doc(db, "users", user.uid);

        await setDoc(userDocRef, {
          uid: user.uid,
          email: user.email,
          username: user.email?.split("@")[0],
          fullName: userData.fullName,
          image: "",
        });
      } else {
        // Sign In
        const userCredential = await signInWithEmailAndPassword(
          auth,
          userData.email,
          userData.password
        );
        const user = userCredential.user;
        console.log("User signed in:", user);
      }
    } catch (error) {
      console.error("Auth Error:", error.message);

      // Set user-friendly error message
      switch (error.code) {
        case "auth/user-not-found":
        case "auth/wrong-password":
          setErrorMsg("Invalid credentials. Please try again.");
          break;
        case "auth/email-already-in-use":
          setErrorMsg("Email is already in use.");
          break;
        case "auth/weak-password":
          setErrorMsg("Password should be at least 6 characters.");
          break;
        case "auth/invalid-email":
          setErrorMsg("Invalid email address.");
          break;
        default:
          setErrorMsg("Invalid Credentials.");
      }
    }
  };

  const toggleSignInForm = () => {
    setSignInForm(!signInForm);
    setErrorMsg(""); // Clear error on switch
  };

  return (
    <div className="items-center">
      <section className="flex flex-col justify-center items-center h-[100vh] background-image">
        <div className="bg-white/40 shadow-lg p-5 rounded-xl w-90 mg:w-[27%] lg:w-[27%] flex flex-col justify-center items-center py-13">
          <form onSubmit={(e) => e.preventDefault()}>
            <div className="lg:mb-5 mb-2">
              <h1 className="text-center lg:text-4xl font-bold lg:mb-2 text-2xl">
                {signInForm ? "Sign In" : "Sign Up"}
              </h1>
              <p className="text-center lg:text-lg text-sm">
                {signInForm
                  ? "Welcome back, login to continue"
                  : "Welcome, create an account to continue"}
              </p>
            </div>

            <div className="w-full text-center">
              {!signInForm && (
                <input
                  name="fullName"
                  type="text"
                  onChange={handleChangeUserData}
                  className="border-2 border-blue-300 lg:w-10/11 w-8/11 p-2 rounded-xl bg-blue-200/20 lg:text-lg text-sm outline-none lg:mb-5 mb-2 placeholder:text-gray-600"
                  placeholder="Full Name"
                />
              )}
              <input
                name="email"
                type="email"
                onChange={handleChangeUserData}
                className="border-2 border-blue-300 lg:w-10/11 w-8/11 p-2 rounded-xl bg-blue-200/20 lg:text-lg text-sm outline-none lg:mb-5 mb-2 placeholder:text-gray-600"
                placeholder="E-mail"
              />
              <input
                name="password"
                type="password"
                onChange={handleChangeUserData}
                className="border-2 border-blue-300 lg:w-10/11 w-8/11 p-2 rounded-xl lg:text-lg text-sm bg-blue-200/20 outline-none lg:mb-5 mb-2 placeholder:text-gray-600"
                placeholder="Password"
              />
            </div>

            <div className="w-full flex flex-col items-center">
              {errorMsg && (
                <div className="bg-red-100 text-red-700 text-sm font-medium p-2 rounded-lg mb-3 lg:w-10/11 w-8/11">
                  {errorMsg}
                </div>
              )}

              <div className="lg:w-10/11 w-8/11">
                <button
                  onClick={handleAuth}
                  className="bg-blue-500/50 font-semibold p-2 rounded-xl w-full cursor-pointer lg:mb-5 mb-2 outline-none"
                >
                  {signInForm ? "Sign In" : "Sign Up"}
                </button>
              </div>

              <div className="text-gray-600 text-center">
                {signInForm ? "Don't have an account? " : "Already a user? "}
                <button
                  type="button"
                  className="cursor-pointer text-blue-600 font-semibold outline-none"
                  onClick={toggleSignInForm}
                >
                  {signInForm ? "Sign Up" : "Sign In"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Login;
