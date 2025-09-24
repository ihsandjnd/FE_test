"use client";

export default function ExportButton({ onExport }) {
  return (
    <button
      onClick={onExport}
      className="bg-green-500 text-white px-4 py-1 rounded mb-4"
    >
      Export
    </button>
  );
}
