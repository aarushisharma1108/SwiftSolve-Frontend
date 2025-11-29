import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signupUser } from "../apiCallFromBackend/auth";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("");
  const [rollNumber, setRollNumber] = useState("");
  const [adminId, setAdminId] = useState("");
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();

    if (!role) return alert("Please select Student or Admin!");
    if (password !== confirmPassword) return alert("Passwords do not match!");
    if (role === "admin" && !adminId) return alert("Please enter Admin ID!");
    if (role === "student" && !rollNumber)
      return alert("Please enter Roll Number!");

    const userData = {
      name,
      email,
      password,
      role,
      rollNumber: role === "student" ? rollNumber : null,
      adminId: role === "admin" ? adminId : null,
    };

    try {
      await signupUser(userData);
      alert("Signup successful! Login now.");
      navigate("/");
    } catch (err) {
      alert(err.response?.data?.msg || "Signup failed");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSignup}
        className="bg-white p-8 shadow-lg rounded-lg w-96 space-y-4"
      >
        <h1 className="text-2xl font-bold text-center">
          Signup for SwiftSolve
        </h1>

        {/* Name */}
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border rounded px-3 py-2"
          required
        />

        {/* Email */}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border rounded px-3 py-2"
          required
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border rounded px-3 py-2"
          required
        />

        {/* Confirm Password */}
        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="w-full border rounded px-3 py-2"
          required
        />

        {/* Role Selection */}
        <div className="flex justify-between mt-4">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="role"
              value="student"
              checked={role === "student"}
              onChange={(e) => setRole(e.target.value)}
            />
            Student
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="role"
              value="admin"
              checked={role === "admin"}
              onChange={(e) => setRole(e.target.value)}
            />
            Admin
          </label>
        </div>

        {/* Conditional Inputs */}
        {role === "student" && (
          <input
            type="text"
            placeholder="Enter Roll Number"
            value={rollNumber}
            onChange={(e) => setRollNumber(e.target.value)}
            className="w-full border rounded px-3 py-2"
            required
          />
        )}

        {role === "admin" && (
          <input
            type="text"
            placeholder="Enter Admin ID"
            value={adminId}
            onChange={(e) => setAdminId(e.target.value)}
            className="w-full border rounded px-3 py-2"
            required
          />
        )}

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Signup
        </button>

        {/* Link to Login */}
        <p className="text-center text-sm mt-2">
          Already have an account?{" "}
          <span
            className="text-blue-600 cursor-pointer"
            onClick={() => navigate("/")}
          >
            Login
          </span>
        </p>
      </form>
    </div>
  );
}
