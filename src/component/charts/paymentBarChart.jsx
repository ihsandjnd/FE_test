"use client";
import { Bar } from "react-chartjs-2";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function PaymentBarChart({ data }) {
    if (!data || data.length === 0) return <p>No data</p>;
    console.log("PaymentBarChart data:", data);
    const safeData = Array.isArray(data?.data?.rows?.rows)
        ? data.data.rows.rows
        : [];
    console.log("safe", safeData)


    const totals = safeData.reduce(
        (acc, row) => {
            acc.tunai += row.Tunai || 0;
            acc.bca += row.eBca || 0;
            acc.bri += row.eBri || 0;
            acc.bni += row.eBni || 0;
            acc.dki += row.eDKI || 0;
            acc.mandiri += row.eMandiri || 0;
            acc.mega += row.eMega || 0;
            acc.flo += row.eFlo || 0;
            return acc;
        },
        {
            tunai: 0,
            bca: 0,
            bri: 0,
            bni: 0,
            dki: 0,
            mandiri: 0,
            mega: 0,
            flo: 0,
        }
    );

    const chartData = {
        labels: ["BCA", "BRI", "BNI", "DKI", "Mandiri", "Mega", "Flo", "Tunai"],
        datasets: [
            {
                label: "Jumlah Lalin",
                data: [
                    totals.bca,
                    totals.bri,
                    totals.bni,
                    totals.dki,
                    totals.mandiri,
                    totals.mega,
                    totals.flo,
                    totals.tunai,
                ],
                backgroundColor: "#1E3A8A"
            },
        ],
    };

    const options = {
        responsive: true,
        plugins: {
            legend: {
                display: false,
            },
            tooltip: {
                callbacks: {
                    label: (context) => `${context.formattedValue} transaksi`,
                },
            },
        },
        scales: {
            y: {
                beginAtZero: true,
                ticks: {
                    stepSize: 50,
                },
            },
        },
    };

    return (
        <div className="bg-white p-4 rounded-xl shadow">
            {/* <h2 className="text-lg font-semibold mb-2">Lalin per Metode Pembayaran</h2> */}
            <Bar data={chartData} options={options} />
        </div>
    );
}
