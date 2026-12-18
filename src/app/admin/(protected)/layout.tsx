import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function ProtectedAdminLayout({ children }: { children: React.ReactNode }) {
  if (!(await isAdmin())) redirect("/admin/login");

  return (
    <>
      {children}
      <form action="/api/admin/logout" method="post" className="fixed bottom-4 right-4 z-50">
        <button
          type="submit"
          className="cursor-pointer rounded-full bg-[#111111] px-5 py-2.5 text-xs font-bold text-white shadow-lg transition-colors hover:bg-neutral-800"
        >
          Esci dal backoffice
        </button>
      </form>
    </>
  );
}
