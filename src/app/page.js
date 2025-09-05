"use client";

import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">
        🏫 School Management
      </h1>

      <div className="grid gap-6 sm:grid-cols-2 w-full max-w-md">
        {/* Add School */}
        <Link
          href="/add-school"
          className="bg-blue-600 text-white py-4 px-6 rounded-xl shadow-md hover:bg-blue-700 transition text-center font-semibold"
        >
          ➕ Add School
        </Link>

        {/* Show Schools */}
        <Link
          href="/show-school"
          className="bg-green-600 text-white py-4 px-6 rounded-xl shadow-md hover:bg-green-700 transition text-center font-semibold"
        >
          📋 Show Schools
        </Link>
      </div>
    </div>
  );
}
