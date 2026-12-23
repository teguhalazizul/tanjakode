"use client";
export default function AdminError({ reset }: { reset: () => void }) {
  return (
    <div className="py-16">
      <h1 className="text-2xl font-extrabold">Halaman ini gagal dimuat.</h1>
      <p className="mb-6 mt-2 text-muted">Periksa koneksi internet, lalu coba lagi.</p>
      <button className="btn btn-teal" onClick={reset}>Coba lagi</button>
    </div>
  );
}
