"use client";

import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { fetchLalinData, resetData } from "../../../redux/features/lalinSlice";

import FilterBar from "../../../component/laporan/filterBar";
import ReportTable from "../../../component/laporan/reportTable";
import Pagination from "../../../component/laporan/pagination";
import ExportButton from "../../../component/laporan/exportButton";
import { useRouter } from "next/navigation";

export default function LaporanPerHariPage() {
  const dispatch = useDispatch();
    const { is_logged_in } = useSelector((state) => state.auth);
    const router = useRouter();
    useEffect(() => {
      if (!is_logged_in) {
        router.push("/login");
      }
    }, [is_logged_in, router]);
  const { items, loading } = useSelector((state) => state.lalin);

  const [page, setPage] = useState(1);

  useEffect(() => {
    dispatch(fetchLalinData({ search: "", tanggal: "" }));
  }, [dispatch]);

  const handleFilter = ({ search, tanggal }) => {
    dispatch(fetchLalinData({ search, tanggal }));
  };

  const handleReset = () => {
    dispatch(resetData());
    dispatch(fetchLalinData({ search: "", tanggal: "" }));
  };

  const handleExport = () => {
    console.log("Exporting data...", items);
  };

  const dataPerPage = 15;
  const startIdx = (page - 1) * dataPerPage;
  const paginatedData = items.slice(startIdx, startIdx + dataPerPage);
  console.log("datain",paginatedData)

  return (
    <div className="p-6 bg-white">
      <h1 className="text-lg font-bold mb-4 text-gray-800">Laporan Lalin Per Hari</h1>
      <FilterBar onFilter={handleFilter} onReset={handleReset} />
      <ExportButton onExport={handleExport} />

      {loading ? (
        <div>Loading...</div>
      ) : (
        <ReportTable data={paginatedData} />
      )}

      <Pagination
        page={page}
        totalPages={Math.ceil(items.length / dataPerPage)}
        onPageChange={setPage}
      />
    </div>
  );
}
