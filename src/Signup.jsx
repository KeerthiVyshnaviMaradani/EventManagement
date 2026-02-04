// import React, { useState } from "react";
// import "./Signup.css";

// const Signup = () => {
//   const [form, setForm] = useState({
//     username: "",
//     email: "",
//     password: "",
//     confirmPassword: "",
//   });

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log(form);
//     alert("Signup Successful!");
//   };

//   return (
//     <div className="signup-container">
//       {/* NAVBAR */}
//       <nav className="navbar">
//         <div className="logo">📅</div>
//         <div className="nav-links">
//           <a href="#">Home</a>
//           <a href="#">CONTACT US</a>
//         </div>
//       </nav>

//       {/* MAIN CONTENT */}
//       <div className="content">
//         {/* LEFT TEXT */}
//         <div className="left-section">
//           <h1>Eventify</h1>
//           <p className="tagline">"Simplify" your Events</p>

//           <p className="description">
//             Create your account and start managing events easily. Join Eventify
//             today and experience seamless event handling.
//           </p>
//         </div>

//         {/* SIGNUP CARD */}
//         <div className="signup-card">
//           <button className="signup-title">Sign Up</button>

//           <input
//             type="text"
//             name="username"
//             placeholder="Enter Username"
//             onChange={handleChange}
//           />

//           <input
//             type="email"
//             name="email"
//             placeholder="Enter Email"
//             onChange={handleChange}
//           />

//           <input
//             type="password"
//             name="password"
//             placeholder="Enter Password"
//             onChange={handleChange}
//           />

//           <input
//             type="password"
//             name="confirmPassword"
//             placeholder="Confirm Password"
//             onChange={handleChange}
//           />

//           <button className="signup-btn" onClick={handleSubmit}>
//             Create Account
//           </button>

//           <p className="login-text">
//             Already have an account? <span>Login</span>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Signup;

// import React, { useState } from "react";
// import "./Signup.css";

// const Signup = () => {
//   const [form, setForm] = useState({
//     username: "",
//     email: "",
//     password: "",
//     confirmPassword: "",
//   });

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log(form);
//     alert("Signup Successful!");
//   };

//   const handleUserLogin = () => {
//     alert("Login as User clicked");
//   };

//   const handleManagerLogin = () => {
//     alert("Login as Event Manager clicked");
//   };

//   return (
//     <div className="signup-container">
//       {/* NAVBAR */}
//       <nav className="navbar">
//         <div className="logo">📅</div>
//         <div className="nav-links">
//           <a href="#">Home</a>
//           <a href="#">CONTACT US</a>
//         </div>
//       </nav>

//       {/* MAIN CONTENT */}
//       <div className="content">
//         {/* LEFT TEXT */}
//         <div className="left-section">
//           <h1>Eventify</h1>
//           <p className="tagline">"Simplify" your Events</p>

//           <p className="description">
//             Create your account and start managing events easily. Join Eventify
//             today and experience seamless event handling.
//           </p>
//         </div>

//         {/* SIGNUP CARD */}
//         <div className="signup-card">
//           <button className="signup-title">Sign Up</button>

//           <input
//             type="text"
//             name="username"
//             placeholder="Enter Username"
//             onChange={handleChange}
//           />

//           <input
//             type="email"
//             name="email"
//             placeholder="Enter Email"
//             onChange={handleChange}
//           />

//           <input
//             type="password"
//             name="password"
//             placeholder="Enter Password"
//             onChange={handleChange}
//           />

//           <input
//             type="password"
//             name="confirmPassword"
//             placeholder="Confirm Password"
//             onChange={handleChange}
//           />

//           <button className="signup-btn" onClick={handleSubmit}>
//             Create Account
//           </button>

//           <p className="login-text">
//             Already have an account? <span>Login</span>
//           </p>

//           {/* ✅ LOGIN ROLE BUTTONS (ADDED AT LAST) */}
//           <div className="login-role-buttons">
//             <button onClick={handleUserLogin}>Login as User</button>
//             <button onClick={handleManagerLogin}>Login as Event Manager</button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Signup;

// import React, { useState } from "react";
// import "./Signup.css";
// import Footer from "./Footer";

// const Signup = () => {
//   const [form, setForm] = useState({
//     username: "",
//     email: "",
//     password: "",
//     confirmPassword: "",
//   });

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log(form);
//     alert("Signup Successful!");
//   };

//   return (
//     <div className="signup-container">
//       {/* NAVBAR */}
//       <nav className="navbar">
//         <div className="logo">📅</div>
//         <div className="nav-links">
//           <a href="#">Home</a>
//           <a href="#">CONTACT US</a>
//         </div>
//       </nav>

//       {/* MAIN CONTENT */}
//       <div className="content">
//         {/* LEFT SECTION */}
//         <div className="left-section">
//           <h1>Eventify</h1>
//           <p className="tagline">"Simplify" your Events</p>
//           <p className="description">
//             Create your account and start managing events easily. Join Eventify
//             today and experience seamless event handling.
//           </p>
//         </div>

//         {/* SIGNUP CARD */}
//         <div className="signup-card">
//           <button className="signup-title">Sign Up</button>

//           <input
//             type="text"
//             name="username"
//             placeholder="Enter Username"
//             onChange={handleChange}
//           />

//           <input
//             type="email"
//             name="email"
//             placeholder="Enter Email"
//             onChange={handleChange}
//           />

//           <input
//             type="password"
//             name="password"
//             placeholder="Enter Password"
//             onChange={handleChange}
//           />

//           <input
//             type="password"
//             name="confirmPassword"
//             placeholder="Confirm Password"
//             onChange={handleChange}
//           />

//           {/* LOGIN ROLE BUTTONS */}
//           <div className="login-role-buttons">
//             <button>Login as User</button>
//             <button>Login as Event Manager</button>
//           </div>

//           <button className="signup-btn" onClick={handleSubmit}>
//             Create Account
//           </button>

//           <p className="login-text">
//             Already have an account? <span>Login</span>
//           </p>
//         </div>
//       </div>
//       <Footer />
//     </div>
//   );
// };

// export default Signup;

import React, { useState } from "react";
import "./Signup.css";
import Footer from "./Footer";
import axios from "axios";

const Signup = () => {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
    axios
      .post("http://localhost:2000/signup", {
        name: form.username,
        email: form.email,
        password: form.password,
      })
      .then((response) => {
        if (response.data.tatus === "EX:_N") {
          alert("User with this email already exists");
          return;
        } else if (response.data.Status === "OK") {
          alert("User created successfully");
          return;
        } else {
          alert("Something went wrong");
        }
        console.log("Signup Successful:", response.data);
        alert("Signup Successful!");
      })

      .catch((error) => {
        console.error("Error during signup:", error);
        alert("Signup Failed. Please try again.");
      });
  };

  return (
    <>
      {/* SIGNUP PAGE */}
      <div className="signup-container">
        {/* NAVBAR */}
        <nav className="navbar">
          <div className="logo">📅</div>
          <div className="nav-links">
            <a href="#">Home</a>
            <a href="#">CONTACT US</a>
          </div>
        </nav>

        {/* MAIN CONTENT */}
        <div className="content">
          {/* LEFT SECTION */}
          <div className="left-section">
            <h1>Eventify</h1>
            <p className="tagline">"Simplify" your Events</p>
            <p className="description">
              Create your account and start managing events easily. Join
              Eventify today and experience seamless event handling.
            </p>
          </div>

          {/* SIGNUP CARD */}
          <div className="signup-card">
            <button className="signup-title">Sign Up</button>

            <input
              type="text"
              name="username"
              placeholder="Enter Username"
              onChange={handleChange}
            />

            <input
              type="email"
              name="email"
              placeholder="Enter Email"
              onChange={handleChange}
            />

            <input
              type="password"
              name="password"
              placeholder="Enter Password"
              onChange={handleChange}
            />

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              onChange={handleChange}
            />

            {/* LOGIN ROLE BUTTONS */}
            <div className="login-role-buttons">
              <button>Login as User</button>
              <button>Login as Event Manager</button>
            </div>

            <button className="signup-btn" onClick={handleSubmit}>
              Create Account
            </button>

            <p className="login-text">
              Already have an account?{" "}
              <span
                onClick={() => {
                  window.location.href = "/login";
                }}
              >
                Login
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* FOOTER OUTSIDE */}
      <Footer />
    </>
  );
};

export default Signup;
