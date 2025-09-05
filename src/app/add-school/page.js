    "use client";

import { useForm } from "react-hook-form";
import axios from "axios";
import { useState } from "react";

export default function AddSchoolPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const [message, setMessage] = useState("");

  const onSubmit = async (data) => {
    try {
      await axios.post("/api/schools", data);
      setMessage("✅ School added successfully!");
      reset();
    } catch (err) {
      setMessage("❌ Failed to add school!");
    }
  };

  return (
    <div className="max-w-lg mx-auto bg-white shadow-lg rounded-xl p-6 mt-6">
      <h2 className="text-2xl font-bold mb-6 text-center">Add School</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <input
          type="text"
          placeholder="School Name"
          {...register("name", { required: "Name is required" })}
          className="w-full border p-2 rounded"
        />
        {errors.name && <p className="text-red-500">{errors.name.message}</p>}

        <input
          type="text"
          placeholder="Address"
          {...register("address", { required: "Address is required" })}
          className="w-full border p-2 rounded"
        />

        <input
          type="text"
          placeholder="City"
          {...register("city", { required: "City is required" })}
          className="w-full border p-2 rounded"
        />

        <input
          type="text"
          placeholder="State"
          {...register("state", { required: "State is required" })}
          className="w-full border p-2 rounded"
        />

        <input
          type="number"
          placeholder="Contact Number"
          {...register("contact", {
            required: "Contact is required",
            minLength: { value: 10, message: "At least 10 digits" },
          })}
          className="w-full border p-2 rounded"
        />

        <input
          type="email"
          placeholder="Email"
          {...register("email_id", {
            required: "Email is required",
            pattern: { value: /^\S+@\S+$/i, message: "Invalid email" },
          })}
          className="w-full border p-2 rounded"
        />
        {errors.email_id && (
          <p className="text-red-500">{errors.email_id.message}</p>
        )}

        <input
          type="text"
          placeholder="Image URL"
          {...register("image", { required: "Image URL is required" })}
          className="w-full border p-2 rounded"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Add School
        </button>
      </form>

      {message && <p className="mt-4 text-center text-green-600">{message}</p>}
    </div>
  );
}
