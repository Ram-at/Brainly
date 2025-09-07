import { useState } from "react";
import { Button } from "../components/Button";
import axios from "axios";
import { BACKEND_URL } from "../config";
import { useNavigate } from "react-router-dom";

export const Signup = () => {
    const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

 const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault(); // Prevent form reload

  try {
    const response = await axios.post(BACKEND_URL + "/api/v1/signup", formData);
        navigate("/signin")
    alert("You are signed up successfully");
    console.log("Response:", response.data);
  } catch (error) {
    console.error("Signup error:", error);
    alert("Signup failed. Please try again.");
  }
};

  return (
    <div className="w-screen h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-white rounded shadow-lg p-8 min-w-[300px]">
        <h2 className="text-2xl font-semibold mb-6 text-center">Sign Up</h2>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            className="w-full px-4 py-2 border rounded"
          />
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="Username"
            className="w-full px-4 py-2 border rounded"
          />
          <input
            type="password"
            name="password"
            onChange={handleChange}
            value={formData.password}
            placeholder="Password"
            className="w-full px-4 py-2 border rounded"
          />

          <Button text="Sign Up" varient="primary"  />
        </form>
      </div>
    </div>
  );
};
