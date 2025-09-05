"use client";

import { useEffect, useState } from "react";
import axios from "axios";

export default function ShowSchoolsPage() {
  const [schools, setSchools] = useState([]);

  useEffect(() => {
    const fetchSchools = async () => {
      try {
        const res = await axios.get("/api/schools");
        setSchools(res.data);
      } catch (err) {
        console.error("Error fetching schools:", err);
      }
    };
    fetchSchools();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6 text-center">Schools List</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {schools.map((school) => (
          <div
            key={school.id}
            className="bg-white shadow-md rounded-xl p-4 hover:shadow-lg transition"
          >
            <img
              src={school.image}
              alt={school.name}
              className="w-full h-40 object-cover rounded-lg"
            />
            <h3 className="text-lg font-bold mt-3">{school.name}</h3>
            <p className="text-gray-600">{school.address}</p>
            <p className="text-sm text-gray-500">
              {school.city}, {school.state}
            </p>
            <p className="text-sm text-gray-500">📞 {school.contact}</p>
            <p className="text-sm text-gray-500">✉️ {school.email_id}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
