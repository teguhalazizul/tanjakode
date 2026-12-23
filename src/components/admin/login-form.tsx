"use client";
import { useActionState } from "react";
import { signIn } from "@/app/admin/actions";

export function LoginForm({ notice }: { notice?: string }) {
  const [state, action, pending] = useActionState(signIn, { error: notice });
  return (
    <form action={action} className="space-y-5">
      <div><label className="label" htmlFor="email">Email</label><input className="field" id="email" name="email" type="email" autoComplete="username" required /></div>
      <div><label className="label" htmlFor="password">Kata sandi</label><input className="field" id="password" name="password" type="password" autoComplete="current-password" required /></div>
      {state.error && <p role="alert" className="text-sm font-medium text-danger">{state.error}</p>}
      <button className="btn btn-teal w-full" disabled={pending}>{pending ? "Memeriksa..." : "Masuk"}</button>
    </form>
  );
}
