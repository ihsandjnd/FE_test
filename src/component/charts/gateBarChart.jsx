"use client";
import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

export default function GateBarChart({ data }) {
  const safeData = Array.isArray(data?.data?.rows?.rows)
    ? data.data.rows.rows
    : [];

  const totals = safeData.reduce((acc, row) => {
    const gate = `Gerbang ${row.IdGerbang}`;
    if (!acc[gate]) acc[gate] = 0;
    acc[gate] +=
      (row.Tunai || 0) +
      (row.eBca || 0) +
      (row.eBri || 0) +
      (row.eBni || 0) +
      (row.eMandiri || 0) +
      (row.eDKI || 0) +
      (row.eFlo || 0);
    return acc;
  }, {});

  const chartData = Object.keys(totals).map((key) => ({
    gate: key,
    total: totals[key],
  }));

  return (
    <div className="w-full h-80 bg-white p-4 rounded-xl shadow">
      {/* <h2 className="text-lg font-bold mb-4">Jumlah Lalin per Gerbang</h2> */}
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="gate" />
          <YAxis />
          <Tooltip
            labelStyle={{ color: "#808080" }}
            itemStyle={{ color: "#808080" }}
          />
          <Legend />
          <Bar dataKey="total" fill="#0057A0" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
