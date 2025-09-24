"use client";
import React from "react";
import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from "recharts";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28"];

export default function ShiftPieChart({ data }) {
    const safeData = Array.isArray(data?.data?.rows?.rows)
        ? data.data.rows.rows
        : [];

    const totals = safeData.reduce((acc, row) => {
        const shift = `Shift ${row.Shift}`;
        if (!acc[shift]) acc[shift] = 0;
        acc[shift] +=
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
        name: key,
        value: totals[key],
    }));

    return (
        <div className="bg-white p-4 rounded-xl shadow">
            {/* <h2 className="text-lg font-bold mb-4">Distribusi Lalin per Shift</h2> */}
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={chartData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={120}
                        fill="#8884d8"
                        dataKey="value"
                        label
                    >
                        {chartData.map((_, index) => (
                            <Cell key={index} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
}
