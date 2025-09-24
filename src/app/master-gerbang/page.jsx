"use client";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchGerbang,
  addGerbang,
  updateGerbang,
  deleteGerbang,
} from "../../redux/features/gerbangSlice";
import { FiEdit, FiEye, FiTrash2 } from "react-icons/fi";
import { useRouter } from "next/navigation";


const MasterGerbang = () => {
  const dispatch = useDispatch();
  const { is_logged_in } = useSelector((state) => state.auth);
  const router = useRouter();
  useEffect(() => {
    if (!is_logged_in) {
      router.push("/login");
    }
  }, [is_logged_in, router]);
  const { items, loading, status, error, pagination } = useSelector((state) => state.gerbang);

  const [search, setSearch] = useState("");
  const [entries, setEntries] = useState(5);
  const [page, setPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    id: "",
    IdCabang: "",
    NamaGerbang: "",
    NamaCabang: "",
  });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    dispatch(fetchGerbang());
  }, [dispatch]);

  const filteredData = items.filter((item) => {
    const cabang = item.NamaCabang ? item.NamaCabang.toLowerCase() : "";
    const gerbang = item.NamaGerbang ? item.NamaGerbang.toLowerCase() : "";
    const id = String(item.id);

    return (
      cabang.includes(search.toLowerCase()) ||
      gerbang.includes(search.toLowerCase()) ||
      id.includes(search)
    );
  });

  const totalPages = Math.ceil(filteredData.length / entries);
  const paginatedData = filteredData.slice(
    (page - 1) * entries,
    page * entries
  );

  const handleOpenModal = (item = null) => {
    if (item) {
      setEditId(`${item.IdCabang}-${item.id}`);
      setFormData({
        id: item.id,
        IdCabang: item.IdCabang,
        NamaGerbang: item.NamaGerbang,
        NamaCabang: item.NamaCabang,
      });
    } else {
      setEditId(null);
      setFormData({ id: "", IdCabang: "", NamaGerbang: "", NamaCabang: "" });
    }
    setShowModal(true);
  };
  const handleSubmit = async () => {
    if (editId) {
      // update
      const result = await dispatch(
        updateGerbang({
          id: formData.id,
          IdCabang: formData.IdCabang,
          data: formData,
        })
      );

      if (updateGerbang.fulfilled.match(result)) {
        await dispatch(fetchGerbang());
        alert("Data berhasil diperbarui!");
      } else {
        alert("Gagal memperbarui data!");
      }

    } else {
      // add
      const result = await dispatch(
        addGerbang({
          id: Number(formData.id),
          IdCabang: Number(formData.IdCabang),
          NamaGerbang: formData.NamaGerbang,
          NamaCabang: formData.NamaCabang,
        })
      );

      if (addGerbang.fulfilled.match(result)) {
        await dispatch(fetchGerbang());
        alert("Data berhasil ditambahkan!");
      } else {
        alert("Gagal menambahkan data!");
      }
    }

    setShowModal(false);
  };


  const handleDelete = async (row) => {
    if (confirm("Yakin hapus data ini?")) {
      const result = await dispatch(
        deleteGerbang({
          id: row.id,
          IdCabang: row.IdCabang,
        })
      );

      if (deleteGerbang.fulfilled.match(result)) {
        alert("Data berhasil dihapus!");
        dispatch(fetchGerbang());
      } else {
        alert("Gagal menghapus data: " + (result.payload?.message || "Unknown error"));
      }
    }
  };

  if (status === "loading") return <p>Loading...</p>;
  if (status === "failed") return <p>Error: {error}</p>;

  return (
    <div className="p-6 bg-white">
      <h2 className="text-lg font-semibold mb-4 text-gray-800">Master Data Gerbang</h2>

      <div className="flex justify-between items-center mb-4">
        <input
          type="text"
          placeholder="Search"
          className="border px-3 py-2 rounded w-64 text-gray-800"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button
          onClick={() => handleOpenModal()}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Tambah
        </button>
      </div>

      {/* Table */}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <table className="w-full border text-sm text-gray-800">
          <thead className="bg-gray-100">
            <tr>
              <th className="border px-3 py-2">No</th>
              <th className="border px-3 py-2">Ruas</th>
              <th className="border px-3 py-2">Gerbang</th>
              <th className="border px-3 py-2">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.length > 0 ? (
              paginatedData.map((row, index) => (
                <tr key={`${row.IdCabang}-${row.id}-${index}`}>
                  <td className="border px-3 py-2">
                    {(page - 1) * entries + index + 1}
                  </td>
                  <td className="border px-3 py-2">{row.NamaCabang}</td>
                  <td className="border px-3 py-2">{row.NamaGerbang}</td>
                  <td className="border px-3 py-2 space-x-2">
                    <button
                      onClick={() => handleOpenModal(row)}
                      className="bg-yellow-500 text-white px-3 py-1 rounded"
                    >
                      <FiEdit className="text-gray-800"/>
                    </button>
                    <button
                      onClick={() => handleDelete(row)}
                      className="bg-red-600 text-white px-3 py-1 rounded"
                    >
                      <FiTrash2 className="text-gray-800"/>
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center py-3">
                  Data tidak ditemukan
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}

      {/* Pagination*/}
      <div className="flex justify-between items-center mt-4">
        <div className="text-gray-800">
          Show:{" "}
          <select
            value={entries}
            onChange={(e) => {
              setEntries(Number(e.target.value));
              setPage(1);
            }}
            className="border px-2 py-1 rounded text-gray-800"
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
          </select>{" "}
          entries
        </div>

        <div className="flex space-x-2">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-3 py-1 border rounded disabled:opacity-50 text-gray-800"
          >
            &lt;
          </button>
          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              className={`px-3 py-1 border rounded ${page === i + 1 ? "bg-blue-500 text-white" : ""
                }`}
            >
              {i + 1}
            </button>
          ))}
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="px-3 py-1 border rounded disabled:opacity-50 text-gray-800"
          >
            &gt;
          </button>
        </div>
      </div>
      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded p-6 w-1/3">
            <h2 className="text-lg font-bold mb-4 text-gray-800">
              {editId ? "Edit Gerbang" : "Tambah Gerbang"}
            </h2>
            <div className="mb-2 text-gray-800">
              <label className="block">ID Gerbang</label>
              <input
                type="number"
                value={formData.id}
                onChange={(e) =>
                  setFormData({ ...formData, id: Number(e.target.value) })
                }
                className="border p-2 rounded w-full"
              />
            </div>
            <div className="mb-2 text-gray-800">
              <label className="block">ID Cabang</label>
              <input
                type="number"
                value={formData.IdCabang}
                onChange={(e) =>
                  setFormData({ ...formData, IdCabang: Number(e.target.value) })
                }
                className="border p-2 rounded w-full"
              />
            </div>
            <div className="mb-2 text-gray-800">
              <label className="block">Nama Cabang</label>
              <input
                type="text"
                value={formData.NamaCabang}
                onChange={(e) =>
                  setFormData({ ...formData, NamaCabang: e.target.value })
                }
                className="border p-2 rounded w-full"
              />
            </div>
            <div className="mb-2 text-gray-800">
              <label className="block">Nama Gerbang</label>
              <input
                type="text"
                value={formData.NamaGerbang}
                onChange={(e) =>
                  setFormData({ ...formData, NamaGerbang: e.target.value })
                }
                className="border p-2 rounded w-full"
              />
            </div>
            <div className="flex justify-end space-x-2 mt-4 text-gray-800">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 border rounded"
              >
                Batal
              </button>
              <button
                onClick={handleSubmit}
                className="bg-blue-600 text-white px-4 py-2 rounded"
              >
                Simpan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MasterGerbang;
