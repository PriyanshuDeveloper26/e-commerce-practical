import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../store/slices/authSlice";
import { useNavigate } from "react-router-dom";

export default function Login(){
  const [username, setUsername] = useState("kminchelle"); // dummyjson example user
  const [password, setPassword] = useState("0lelplR");
  const dispatch = useDispatch();
  const { loading, error, token } = useSelector(s => s.auth);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    const res = await dispatch(loginUser({ username, password }));
    if (res.meta.requestStatus === "fulfilled") navigate("/");
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-2xl mb-4">Login</h2>
      <form onSubmit={submit} className="flex flex-col gap-3">
        <input value={username} onChange={e=>setUsername(e.target.value)} placeholder="username" className="border px-3 py-2 rounded" />
        <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="password" type="password" className="border px-3 py-2 rounded" />
        <button disabled={loading} className="bg-blue-600 text-white py-2 rounded">Login</button>
        {error && <div className="text-red-500">{JSON.stringify(error)}</div>}
        <div className="text-sm text-gray-600 mt-2">Use dummyjson credentials (e.g. kminchelle / 0lelplR) or any from API docs.</div>
      </form>
    </div>
  );
}
