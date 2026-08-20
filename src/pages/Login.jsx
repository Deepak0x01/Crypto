import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { getUsers, loginUser } from "../utils/auth";
import "./Login.css";

export default function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);


  const handleLogin = () => {

    const users = getUsers();

    const user = users.find(
      (u) => u.email === email && u.password === password
    );


    if (!user) {
      alert("Invalid email or password");
      return;
    }


    loginUser(user);
    navigate("/");

  };


  return (

    <div className="crypto-background">

      <div className="crypto-card">


        <div className="crypto-logo">
          <span>₿</span> CryptoVerse
        </div>


        <h2>
          Welcome Back
        </h2>


        <p>
          Login to manage your crypto portfolio
        </p>



        <div className="input-box">

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
          />

        </div>



        <div className="input-box password-box">

          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
          />


          <span
            onClick={()=>setShowPassword(!showPassword)}
          >
            {showPassword ? "🙈" : "👁"}
          </span>


        </div>



        <button onClick={handleLogin}>
          Login
        </button>



        <div className="forgot">
          <a href="#">
            Forgot Password?
          </a>
        </div>



        <div className="signup-text">

          Don't have an account?

          <Link to="/signup">
            Create Account
          </Link>

        </div>


      </div>

    </div>

  );
}