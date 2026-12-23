import Link from "next/link";
export default function NotFound() {
  return (
    <main className="wrap flex min-h-svh flex-col items-start justify-center gap-6">
      <h1 className="title">Halaman ini tidak ada.</h1>
      <p className="max-w-md text-lg text-muted">Alamatnya mungkin salah ketik atau sudah dipindahkan.</p>
      <Link href="/" className="btn btn-teal">Kembali ke beranda</Link>
    </main>
  );
}
