
"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

const supabase = createClient();

const ADMIN_ID = "87a2014c-4157-498f-83ef-9890c25a3516";

export default function AdminDashboard() {
  const router = useRouter();

  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDashboard() {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError || !user || user.id !== ADMIN_ID) {
        await supabase.auth.signOut();
        router.replace("/admin/login");
        return;
      }

      const { data, error } = await supabase
        .from("contact_messages")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        setError(error.message);
      } else {
        setMessages(data || []);
      }

      setLoading(false);
    }

    loadDashboard();
  }, [router]);

  async function handleLogout() {
    await supabase.auth.signOut();
    router.replace("/admin/login");
  }

  async function deleteMessage(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this message?"
    );

    if (!confirmed) return;

    const { error } = await supabase
      .from("contact_messages")
      .delete()
      .eq("id", id);

    if (error) {
      setError(error.message);
      return;
    }

    setMessages((previous) =>
      previous.filter((message) => message.id !== id)
    );
  }

  async function toggleMessageStatus(message) {
    const newStatus =
      message.status === "unread" ? "read" : "unread";

    const { error } = await supabase
      .from("contact_messages")
      .update({ status: newStatus })
      .eq("id", message.id);

    if (error) {
      setError(error.message);
      return;
    }

    setMessages((previous) =>
      previous.map((item) =>
        item.id === message.id
          ? { ...item, status: newStatus }
          : item
      )
    );
  }

  const today = new Date().toDateString();

  const todayMessages = messages.filter(
    (message) =>
      new Date(message.created_at).toDateString() === today
  ).length;

  const unreadMessages = messages.filter(
    (message) => message.status === "unread"
  ).length;

  const latestMessage =
    messages.length > 0
      ? new Date(messages[0].created_at).toLocaleDateString()
      : "No messages";

  const stats = [
    {
      label: "Total Messages",
      value: messages.length,
      note: "All received messages",
      icon: "✉",
    },
    {
      label: "Today's Messages",
      value: todayMessages,
      note: "Received today",
      icon: "↗",
    },
    {
      label: "Unread Messages",
      value: unreadMessages,
      note: "Waiting for review",
      icon: "◷",
    },
    {
      label: "Latest Message",
      value: latestMessage,
      note: "Most recent activity",
      icon: "◉",
    },
  ];

  return (
    <main className="min-h-screen bg-[#f7f8fa] text-slate-900">
      <div className="flex min-h-screen">

        {/* Sidebar */}
        <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200 bg-white px-5 py-7 md:flex">

          <div className="mb-12 px-3">
            <h1 className="text-2xl font-bold tracking-tight">
              Aniket<span className="text-indigo-600">.</span>
            </h1>
            <p className="mt-1 text-xs font-medium uppercase tracking-[3px] text-slate-400">
              Workspace
            </p>
          </div>

          <p className="mb-3 px-3 text-[11px] font-bold uppercase tracking-widest text-slate-400">
            Overview
          </p>

          <nav className="space-y-1">

            <button
              onClick={() => router.push("/admin")}
              className="flex w-full items-center gap-3 rounded-xl bg-indigo-50 px-4 py-3 text-left text-sm font-semibold text-indigo-700"
            >
              <span>▦</span>
              Dashboard
            </button>

            <button
              onClick={() => router.push("/admin/projects")}
              className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
            >
              <span>◫</span>
              Manage Projects
            </button>

            <button
              onClick={() => router.push("/")}
              className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
            >
              <span>↗</span>
              View Portfolio
            </button>

          </nav>

          <div className="mt-auto border-t border-slate-100 pt-5">
            <div className="mb-5 flex items-center gap-3 px-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700">
                A
              </div>
              <div>
                <p className="text-sm font-semibold">Administrator</p>
                <p className="text-xs text-slate-400">Portfolio Owner</p>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="w-full rounded-xl px-4 py-3 text-left text-sm font-semibold text-red-500 transition hover:bg-red-50"
            >
              ↪ &nbsp; Sign out
            </button>
          </div>

        </aside>

        {/* Main Content */}
        <section className="min-w-0 flex-1">

          {/* Topbar */}
          <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white px-5 py-5 sm:px-8 lg:px-10">

            <div>
              <p className="text-xs font-medium text-slate-400">
                Workspace / Dashboard
              </p>
              <h2 className="mt-1 text-xl font-bold tracking-tight">
                Overview
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => router.push("/")}
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                View Site
              </button>

              <button
                onClick={() => router.push("/admin/projects")}
                className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
              >
                + New Project
              </button>

              <button
                onClick={handleLogout}
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 md:hidden"
              >
                Logout
              </button>
            </div>

          </header>

          {/* Dashboard Body */}
          <div className="mx-auto max-w-7xl space-y-8 px-5 py-8 sm:px-8 lg:px-10">

            <div>
              <h3 className="text-2xl font-bold tracking-tight">
                Welcome back, Aniket
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Here's what's happening with your portfolio today.
              </p>
            </div>

            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
                {error}
              </div>
            )}

            {loading ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
                Loading your workspace...
              </div>
            ) : (
              <>

                {/* Statistics */}
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-sm font-bold">Statistics</h3>
                    <span className="text-xs text-slate-400">
                      All time overview
                    </span>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

                    {stats.map((stat, index) => (
                      <div
                        key={stat.label}
                        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                      >
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-medium text-slate-500">
                            {stat.label}
                          </p>

                          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-lg text-indigo-600">
                            {stat.icon}
                          </span>
                        </div>

                        <h4 className={`mt-5 font-bold tracking-tight ${
                          index === 3 ? "text-xl" : "text-3xl"
                        }`}>
                          {stat.value}
                        </h4>

                        <p className="mt-2 text-xs text-slate-400">
                          {stat.note}
                        </p>
                      </div>
                    ))}

                  </div>
                </div>

                {/* Messages */}
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 px-6 py-5">

                    <div>
                      <h3 className="font-bold">
                        Contact Messages
                      </h3>
                      <p className="mt-1 text-xs text-slate-400">
                        Manage messages received from your portfolio.
                      </p>
                    </div>

                    <span className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600">
                      {messages.length} Messages
                    </span>

                  </div>

                  <div className="p-5 sm:p-6">

                    {messages.length === 0 ? (
                      <div className="py-16 text-center">
                        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-2xl text-slate-400">
                          ✉
                        </div>
                        <h4 className="font-semibold">
                          No messages yet
                        </h4>
                        <p className="mt-2 text-sm text-slate-400">
                          New contact messages will appear here.
                        </p>
                      </div>
                    ) : (

                      <div className="space-y-3">

                        {messages.map((message) => (

                          <div
                            key={message.id}
                            className={`rounded-xl border p-5 transition ${
                              message.status === "unread"
                                ? "border-indigo-200 bg-indigo-50/30"
                                : "border-slate-200 bg-white"
                            }`}
                          >

                            <div className="flex flex-wrap items-start justify-between gap-4">

                              <div className="min-w-0 flex-1">

                                <div className="flex flex-wrap items-center gap-3">
                                  <h4 className="font-semibold text-slate-900">
                                    {message.name}
                                  </h4>

                                  <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                                    message.status === "unread"
                                      ? "bg-indigo-100 text-indigo-700"
                                      : "bg-emerald-100 text-emerald-700"
                                  }`}>
                                    {message.status === "unread" ? "Unread" : "Read"}
                                  </span>
                                </div>

                                <p className="mt-2 break-all text-sm text-indigo-600">
                                  {message.email}
                                </p>

                                <p className="mt-1 text-xs text-slate-400">
                                  {new Date(message.created_at).toLocaleString()}
                                </p>

                              </div>

                              <div className="flex flex-wrap gap-2">

                                <button
                                  onClick={() => toggleMessageStatus(message)}
                                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-indigo-300 hover:text-indigo-600"
                                >
                                  {message.status === "unread"
                                    ? "Mark Read"
                                    : "Mark Unread"}
                                </button>

                                <button
                                  onClick={() => deleteMessage(message.id)}
                                  className="rounded-lg border border-red-100 bg-white px-3 py-2 text-xs font-semibold text-red-500 transition hover:bg-red-50"
                                >
                                  Delete
                                </button>

                              </div>

                            </div>

                            <div className="mt-4 border-t border-slate-100 pt-4">
                              <p className="whitespace-pre-wrap break-words text-sm leading-7 text-slate-600">
                                {message.message}
                              </p>
                            </div>

                          </div>

                        ))}

                      </div>

                    )}

                  </div>
                </div>

              </>
            )}

            <footer className="border-t border-slate-200 pt-6 text-center text-xs text-slate-400">
              © {new Date().getFullYear()} Aniket. All rights reserved.
            </footer>

          </div>
        </section>
      </div>
    </main>
  );
}
