"use client";

const metodeCluster = {
  dinaskary: "KTP (Kartu Tanda Pegawai)",
  dinasmitra: "KTP (Kartu Tanda Pegawai)",
  dinasopr: "KTP (Kartu Tanda Pegawai)",
  ebca: "E-Toll",
  ebni: "E-Toll",
  ebri: "E-Toll",
  edki: "E-Toll",
  emandiri: "E-Toll",
  emega: "E-Toll",
  enobu: "E-Toll",
  eflo: "Flo",
  Tunai: "Tunai",
};

export default function ReportTable({ data }) {
  const transformed = data.map((row) => {
    const cluster = metodeCluster[row.metodePembayaran] || row.metodePembayaran;

    const total =
      (row.gol1 || 0) +
      (row.gol2 || 0) +
      (row.gol3 || 0) +
      (row.gol4 || 0) +
      (row.gol5 || 0);

    return {
      ...row,
      metodePembayaran: cluster,
      total,
    };
  });

  return (
    <div className="overflow-x-auto mt-4 border rounded-lg shadow-sm">
      <table className="min-w-full text-sm text-gray-700 border-collapse">
        <thead className="bg-gray-100 text-gray-900">
          <tr>
            <th rowSpan={2} className="px-3 py-2 border">No.</th>
            <th rowSpan={2} className="px-3 py-2 border">Ruas</th>
            <th rowSpan={2} className="px-3 py-2 border">Gerbang</th>
            <th rowSpan={2} className="px-3 py-2 border">Gardu</th>
            <th rowSpan={2} className="px-3 py-2 border">Hari</th>
            <th rowSpan={2} className="px-3 py-2 border">Tanggal</th>
            <th rowSpan={2} className="px-3 py-2 border">Cluster Metode</th>
            <th colSpan={5} className="px-3 py-2 border text-center">Golongan</th>
            <th rowSpan={2} className="px-3 py-2 border">Total Lalin</th>
          </tr>
          <tr>
            <th className="px-3 py-2 border">Gol I</th>
            <th className="px-3 py-2 border">Gol II</th>
            <th className="px-3 py-2 border">Gol III</th>
            <th className="px-3 py-2 border">Gol IV</th>
            <th className="px-3 py-2 border">Gol V</th>
          </tr>
        </thead>

        <tbody>
          {transformed && transformed.length > 0 ? (
            transformed.map((row, idx) => (
              <tr key={idx} className="odd:bg-white even:bg-gray-50">
                <td className="px-3 py-2 border">{idx + 1}</td>
                <td className="px-3 py-2 border">Cabang {row.IdCabang}</td>
                <td className="px-3 py-2 border">Gerbang {row.IdGerbang}</td>
                <td className="px-3 py-2 border">{row.IdGardu}</td>
                <td className="px-3 py-2 border">{row.hari}</td>
                <td className="px-3 py-2 border">{row.tanggal}</td>
                <td className="px-3 py-2 border">{row.metodePembayaran}</td>
                <td className="px-3 py-2 border text-right">{row.gol1 || 0}</td>
                <td className="px-3 py-2 border text-right">{row.gol2 || 0}</td>
                <td className="px-3 py-2 border text-right">{row.gol3 || 0}</td>
                <td className="px-3 py-2 border text-right">{row.gol4 || 0}</td>
                <td className="px-3 py-2 border text-right">{row.gol5 || 0}</td>
                <td className="px-3 py-2 border text-right">{row.total}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={13} className="px-3 py-4 text-center text-gray-500">
                Tidak ada data
              </td>
            </tr>
          )}
        </tbody>

        <tfoot>
          <tr className="bg-gray-50 font-semibold">
            <td colSpan={12} className="px-3 py-2 border text-right">
              Total Lalin Keseluruhan
            </td>
            <td className="px-3 py-2 border text-right">
              {transformed.reduce((sum, row) => sum + (row.total || 0), 0)}
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
