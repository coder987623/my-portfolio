
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AdminDashboard from "./AdminDashboard";

const ADMIN_ID = "87a2014c-4157-498f-83ef-9890c25a3516";

export default async function AdminPage() {
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user || user.id !== ADMIN_ID) {
    redirect("/admin/login");
  }

  return <AdminDashboard />;
}
