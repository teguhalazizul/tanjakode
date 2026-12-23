import Image from "next/image";
import { LoginForm } from "@/components/admin/login-form";

export default async function Login({ searchParams }: { searchParams: Promise<{ akses?: string }> }) {
  const { akses } = await searchParams;
  return (
    <main className="grid min-h-svh lg:grid-cols-2">
      <div className="hidden flex-col justify-between bg-navy p-12 lg:flex">
        <Image src="/brand/tanjakode-lockup-reverse.svg" alt="Tanjakode" width={168} height={36} unoptimized className="h-9 w-auto self-start" />
        <p className="font-mono text-2xl font-medium text-bright">^ saatnya menanjak</p>
      </div>
      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-sm">
          <Image src="/brand/tanjakode-lockup.svg" alt="Tanjakode" width={168} height={36} unoptimized className="mb-10 h-9 w-auto lg:hidden" />
          <h1 className="text-3xl font-extrabold tracking-tight">Masuk ke dashboard</h1>
          <p className="mb-8 mt-2 text-muted">Untuk mengelola isi website Tanjakode.</p>
          <LoginForm notice={akses === "ditolak" ? "Akun ini belum diberi akses admin." : undefined} />
        </div>
      </div>
    </main>
  );
}
