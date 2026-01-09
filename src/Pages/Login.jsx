
import { useState,useEffect } from "react";
import { login,signup } from "../utils/Auth";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = () => {
    try {
      if (isSignup) {
        signup(email, password);
      } else {
        login(email, password);
      }
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  };
  const backgrounds = [
  "/background_image.jpg",  
  "/background6.jpg",
  "/background8.jpg",
];
const [bgIndex, setBgIndex] = useState(0);

useEffect(() => {
  const interval = setInterval(() => {
    setBgIndex((prev) => (prev + 1) % backgrounds.length);
  }, 3000); // 3sec

  return () => clearInterval(interval);
}, []);


  return (
    <div className="relative h-screen w-full overflow-hidden">
    {/* 🎬 BACKGROUND SLIDES */}
    {backgrounds.map((bg, index) => (
    <div
      key={bg}
      className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
        index === bgIndex ? "opacity-100" : "opacity-0"
      }`}
      style={{ backgroundImage: `url(${bg})` }}
    />
  ))}
    
    {/* 🌑 DARK OVERLAY */}
    <div className="absolute inset-0 bg-black/70"></div>

      {/* 🔐 LOGIN CONTENT */}
    <div className="relative z-10 h-full flex items-center justify-center">
      <div className="bg-black/80 p-8 w-96 rounded">
        <h2 className="text-white text-2xl mb-4">
          {isSignup ? "Sign Up" : "Sign In"}
        </h2>

        <input
          className="w-full p-2 mb-3 bg-gray-800 text-white rounded"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="w-full p-2 mb-3 bg-gray-800 text-white rounded"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && (
          <p className="text-red-500 text-sm mb-2">
            {error}
          </p>
        )}

        <button
          className="bg-red-600 w-full py-2 text-white rounded"
          onClick={handleSubmit}
        >
          {isSignup ? "Create Account" : "Login"}
        </button>

        <p
          className="text-gray-400 mt-4 cursor-pointer"
          onClick={() => setIsSignup(!isSignup)}
        >
          {isSignup
            ? "Already have an account? Sign In"
            : "New here? Sign Up"}
        </p>
      </div>
    </div>
      
    </div>
  );
};

export default Login;
