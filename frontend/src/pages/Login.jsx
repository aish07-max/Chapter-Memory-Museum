import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/axios";
import toast from "react-hot-toast";

function Login() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const res = await API.post("/auth/login", form);

      toast.success("Login Successful!");

      localStorage.setItem("token", res.data.token);

      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
    );

    navigate("/dashboard");

    } catch (err) {

      toast.error(
        err.response?.data?.message || "Login Failed"
      );

    }

  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-950 via-blue-900 to-slate-950">

      <form
        onSubmit={handleSubmit}
        className="bg-white/10 backdrop-blur-xl p-10 rounded-3xl w-[420px] border border-white/10"
      >

        <h1 className="text-4xl font-bold text-white mb-8 text-center">
          Welcome Back
        </h1>

        <input
          name="email"
          type="email"
          placeholder="Email"
          onChange={handleChange}
          className="w-full mb-5 p-4 rounded-xl bg-white/20 text-white outline-none"
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
          className="w-full mb-8 p-4 rounded-xl bg-white/20 text-white outline-none"
        />

        <button
          className="w-full bg-cyan-500 hover:bg-cyan-600 text-white py-4 rounded-xl font-bold"
        >
          Login
        </button>

        <p className="text-center text-gray-300 mt-6">

          Don't have an account?

          <Link
            to="/register"
            className="text-cyan-400 ml-2"
          >
            Register
          </Link>

        </p>

      </form>

    </div>

  );

}

export default Login;