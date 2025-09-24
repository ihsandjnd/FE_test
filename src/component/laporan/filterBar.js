"use client";
import { useState } from "react";

export default function FilterBar({ onFilter, onReset }) {
  const [search, setSearch] = useState("");
  const [tanggal, setTanggal] = useState("");

  return (
    <div className="flex gap-3 items-center mb-4">
      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border px-2 py-1 rounded text-gray-800"
      />
      <input
        type="date"
        value={tanggal}
        onChange={(e) => setTanggal(e.target.value)}
        className="border px-2 py-1 rounded text-gray-800"
      />
      <button
        onClick={() => onFilter({ search, tanggal })}
        className="bg-blue-500 text-white px-4 py-1 rounded"
      >
        Filter
      </button>
      <button
        onClick={() => {
          setSearch("");
          setTanggal("");
          onReset();
        }}
        className="bg-gray-400 text-white px-4 py-1 rounded"
      >
        Reset
      </button>
    </div>
  );
}
