import Link from "next/link";

export default function CrmNotFound() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3 px-6 text-center">
      <h2 className="text-xl font-semibold">Not found</h2>
      <p className="max-w-md text-sm opacity-70">That CRM record does not exist or was removed.</p>
      <Link href="/crm" className="text-sm font-medium underline underline-offset-4">
        Back to CRM
      </Link>
    </div>
  );
}
