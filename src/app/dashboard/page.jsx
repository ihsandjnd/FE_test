"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchDashboardData } from "../../redux/features/dashboardSlice";
import PaymentBarChart from "component/charts/paymentBarChart";
import GateBarChart from "component/charts/gateBarChart";
import ShiftPieChart from "component/charts/shiftPieChart";
import BranchPieChart from "component/charts/branchPieChart";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const { is_logged_in } = useSelector((state) => state.auth);
  const router = useRouter();
  useEffect(() => {
    if (!is_logged_in) {
      router.push("/login");
    }
  }, [is_logged_in, router]);
  const dispatch = useDispatch();
  const { items, loading } = useSelector((state) => state.dashboard);
  const [selectedDate, setSelectedDate] = useState("2023-11-01");
  const [appliedDate, setAppliedDate] = useState("2023-11-01");

  useEffect(() => {
    if (appliedDate) {
      dispatch(fetchDashboardData({ date: appliedDate }));
    }
  }, [dispatch, appliedDate]);

  const handleFilter = () => {
    setAppliedDate(selectedDate);
  };

  return (
    <div className="space-y-8 bg-white p-6">
      <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>

      {/* Filter */}
      <div className="flex gap-2 items-center">
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="border p-2 rounded text-gray-800"
        />
        <button
          onClick={handleFilter}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          filter
        </button>
      </div>
      {/*chart */}
      <div className="grid grid-cols-2 gap-4">
        <PaymentBarChart data={items}></PaymentBarChart>
        <BranchPieChart data={items}></BranchPieChart>
        <ShiftPieChart data={items}></ShiftPieChart>
        <GateBarChart data={items}></GateBarChart>
      </div>
    </div>
  );
}
