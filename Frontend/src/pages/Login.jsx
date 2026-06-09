// import React, {
//   useState
// } from "react";

// const Login = () => {

//   const [email,setEmail] =
//   useState("");

//   const [password,setPassword] =
//   useState("");

//   const submitHandler=(e)=>{
//     e.preventDefault();

//     console.log(email,password);
//   }

//   return(
//     <div>
//       <h2>Admin Login</h2>

//       <form onSubmit={submitHandler}>

//         <input
//         type="email"
//         placeholder="Email"
//         value={email}
//         onChange={(e)=>
//         setEmail(e.target.value)}
//         />

//         <input
//         type="password"
//         placeholder="Password"
//         value={password}
//         onChange={(e)=>
//         setPassword(e.target.value)}
//         />

//         <button>
//           Login
//         </button>

//       </form>
//     </div>
//   )
// }

// export default Login;


import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginAdmin } from "../features/authSlice";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, error } = useSelector(
    (state) => state.auth
  );

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    const result = await dispatch(
      loginAdmin(formData)
    );

    if (
      result.meta.requestStatus ===
      "fulfilled"
    ) {
      navigate("/");
    }
  };

  return (
    <div className="form-container">
      <h2>Admin Login</h2>

      <form onSubmit={submitHandler}>
        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
        />

        <button>
          {loading
            ? "Logging..."
            : "Login"}
        </button>

        {error && <p>{error}</p>}
      </form>
    </div>
  );
};

export default Login;