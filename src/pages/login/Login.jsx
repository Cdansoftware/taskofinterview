import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [cred, setCred] = useState({ email: "", password: "" });
  const [error, setError] = useState(false);


  const handleChange = (e) => {
    setCred({ ...cred, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const resp = await axios.post(
        "https://devnode.foodonreels.com:6163/api/admin/auth/login",
        {
          email: cred.email,
          password: cred.password,
        }
      );

      if (resp.status === 200) {
        console.log(resp.data, "Login success");
        navigate("/dashboard");
      }
    } catch (err) {
      console.error(err);
      setError("Invalid credentials. Please try again.");
    }
  };

  return (
    <div class="container px-5 flex justify-center mx-auto ">
      <form
        onSubmit={handleSubmit}
        class="w-[400px] bg-white rounded-lg p-8 flex flex-col md:ml-auto mt-10 md:mt-0 relative z-10 shadow-md mx-auto"
      >
        <h2 class="text-gray-900 text-lg mb-1 font-medium title-font">Login</h2>
        <p class="leading-relaxed mb-5 text-gray-600">
          Post-ironic portland shabby chic echo park, banjo fashion axe
        </p>
        <div class="relative mb-4">
          <label for="email" class="leading-7 text-sm text-gray-600">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={cred.email}
            onChange={handleChange}
            class="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
            required
          />
          {cred.email && <p className="text-red-400 text-sm">required</p>}
        </div>
        <div class="relative mb-4">
          <label for="message" class="leading-7 text-sm text-gray-600">
            Message
          </label>
          <input
            id="password"
            type="password"
            name="password"
            value={cred.password}
            onChange={handleChange}
            class="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 resize-none leading-6 transition-colors duration-200 ease-in-out"
            required
          />
          {cred.password && <p className="text-red-400 text-sm">required</p>}
        </div>
        <button
          type="submit"
          className="text-white bg-red-200 border-0 py-2 px-6 focus:outline-none rounded text-lg"
        >
          Login
        </button>
        <p class="text-xs text-gray-500 mt-3">
          Chicharrones blog helvetica normcore iceland tousled brook viral
          artisan.
        </p>
      </form>
    </div>
  );
};

export default Login;
