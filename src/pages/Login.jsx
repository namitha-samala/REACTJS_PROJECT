import { useState } from "react";
import { auth } from "../firebase/config";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut
} from "firebase/auth";
import { useSearchParams, useNavigate } from "react-router-dom";
import "./Login.css";
import { sendEmailVerification } from "firebase/auth";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [searchParams] = useSearchParams();
  const mode = searchParams.get("mode");
  const navigate = useNavigate();

  // const handleLogin = async () => {
  //   try {
  //     await signInWithEmailAndPassword(auth, email, password);
  //     alert("Logged in successfully ✅");
  //     setEmail("");
  //     setPassword("");
  //     navigate("/");
  //   } catch (error) {
  //     alert(error.message);
  //   }
  // };

  // const handleSignup = async () => {
  //   try {
  //     await createUserWithEmailAndPassword(auth, email, password);
  //     await signOut(auth);
  //     alert("Account created successfully ✅ Please login");
  //     setEmail("");
  //     setPassword("");
  //     navigate("/login?mode=login");
  //   } catch (error) {
  //     alert(error.message);
  //   }
  // };











const handleSignup = async () => {
  try {
    if (!email || !password) {
      alert("Please fill all fields ❗");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Enter a valid email address ❗");
      return;
    }

    // ✅ Only minimum password rule
    if (password.length < 6) {
      alert("Password must be at least 6 characters ❗");
      return;
    }

    const userCredential = await createUserWithEmailAndPassword(auth, email, password);

    await sendEmailVerification(userCredential.user);
    await signOut(auth);

    alert("Verification email sent 📩 Please verify before login");
    navigate("/login?mode=login");

  } catch (error) {
    console.error(error);
    alert(error.message);
  }
};


const handleLogin = async () => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);

    await userCredential.user.reload();

    // 👑 Admin bypass
    if (
  email !== "admin@gmail.com" &&
  !userCredential.user.emailVerified
) {
  alert("Please verify your email before logging in ❗");
  await signOut(auth);
  return;
}

    alert("Logged in successfully ✅");
    navigate("/");

    setEmail("");
    setPassword("");

  } catch (error) {
    alert(error.message);
  }
};

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>{mode === "signup" ? "Signup" : "Login"}</h2>
        <input
          value={email}
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          value={password}
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />
        {mode === "signup" ? (
          <button onClick={handleSignup}>Signup</button>
        ) : (
          <button onClick={handleLogin}>Login</button>
        )}
      </div>
    </div>
  );
}




