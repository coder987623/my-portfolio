
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const supabase = createClient();
const ADMIN_ID = "87a2014c-4157-498f-83ef-9890c25a3516";

const emptyForm = {
  title: "",
  description: "",
  image_url: "",
  github_url: "",
  live_url: "",
  technologies: "",
  is_published: false,
};

export default function ProjectsAdminPage() {
  const router = useRouter();

  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    async function loadProjects() {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError || !user || user.id !== ADMIN_ID) {
        router.replace("/admin/login");
        return;
      }

      await fetchProjects();
      setLoading(false);
    }

    loadProjects();
  }, [router]);

  async function fetchProjects() {
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setError(error.message);
      return;
    }

    setProjects(data || []);
  }

  function handleChange(event) {
    const { name, value, type, checked } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
    setError("");
    setSuccess("");
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setSaving(true);
    setError("");
    setSuccess("");

    const projectData = {
      title: form.title.trim(),
      description: form.description.trim(),
      image_url: form.image_url.trim() || null,
      github_url: form.github_url.trim() || null,
      live_url: form.live_url.trim() || null,
      technologies: form.technologies
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      is_published: form.is_published,
      updated_at: new Date().toISOString(),
    };

    if (!projectData.title) {
      setError("Project title is required.");
      setSaving(false);
      return;
    }

    let result;

    if (editingId) {
      result = await supabase
        .from("projects")
        .update(projectData)
        .eq("id", editingId);
    } else {
      result = await supabase
        .from("projects")
        .insert([projectData]);
    }

    if (result.error) {
      setError(result.error.message);
      setSaving(false);
      return;
    }

    setSuccess(
      editingId
        ? "Project updated successfully!"
        : "Project added successfully!"
    );

    resetForm();
    await fetchProjects();
    setSaving(false);
  }

  function editProject(project) {
    setEditingId(project.id);

    setForm({
      title: project.title || "",
      description: project.description || "",
      image_url: project.image_url || "",
      github_url: project.github_url || "",
      live_url: project.live_url || "",
      technologies: (project.technologies || []).join(", "),
      is_published: project.is_published || false,
    });

    setError("");
    setSuccess("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function deleteProject(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (!confirmed) return;

    const { error } = await supabase
      .from("projects")
      .delete()
      .eq("id", id);

    if (error) {
      setError(error.message);
      return;
    }

    setSuccess("Project deleted successfully!");
    setProjects((previous) =>
      previous.filter((project) => project.id !== id)
    );
  }

  async function togglePublish(project) {
    const { error } = await supabase
      .from("projects")
      .update({
        is_published: !project.is_published,
        updated_at: new Date().toISOString(),
      })
      .eq("id", project.id);

    if (error) {
      setError(error.message);
      return;
    }

    await fetchProjects();
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-100 p-10">
        Loading projects...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 px-6 py-12">
      <div className="mx-auto max-w-5xl">

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-600">
              Portfolio Management
            </p>

            <h1 className="text-3xl font-bold text-gray-900">
              Manage Projects
            </h1>

            <p className="mt-2 text-gray-500">
              Add, edit and publish your portfolio projects.
            </p>
          </div>

          <button
            onClick={() => router.push("/admin")}
            className="rounded-lg bg-gray-900 px-5 py-3 font-semibold text-white hover:bg-blue-600"
          >
            Back to Dashboard
          </button>
        </div>

        <div className="mb-10 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

          <h2 className="mb-6 text-xl font-bold text-gray-900">
            {editingId ? "Edit Project" : "Add New Project"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Project Title *
              </label>

              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                required
                placeholder="Enter project title"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Description
              </label>

              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows="4"
                placeholder="Describe your project"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Project Image URL
              </label>

              <input
                name="image_url"
                type="url"
                value={form.image_url}
                onChange={handleChange}
                placeholder="https://example.com/image.png"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  GitHub URL
                </label>

                <input
                  name="github_url"
                  type="url"
                  value={form.github_url}
                  onChange={handleChange}
                  placeholder="https://github.com/..."
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Live Demo URL
                </label>

                <input
                  name="live_url"
                  type="url"
                  value={form.live_url}
                  onChange={handleChange}
                  placeholder="https://..."
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>

            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Technologies
              </label>

              <input
                name="technologies"
                value={form.technologies}
                onChange={handleChange}
                placeholder="Next.js, React, Supabase, Tailwind CSS"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              />

              <p className="mt-2 text-xs text-gray-400">
                Separate technologies using commas.
              </p>
            </div>

            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                name="is_published"
                checked={form.is_published}
                onChange={handleChange}
                className="h-4 w-4"
              />

              <span className="text-sm font-medium text-gray-700">
                Publish this project publicly
              </span>
            </label>

            {error && (
              <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {error}
              </p>
            )}

            {success && (
              <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
                {success}
              </p>
            )}

            <div className="flex flex-wrap gap-3">

              <button
                type="submit"
                disabled={saving}
                className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
              >
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Update Project"
                    : "Add Project"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-700 hover:bg-gray-100"
                >
                  Cancel
                </button>
              )}

            </div>
          </form>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

          <h2 className="mb-6 text-xl font-bold text-gray-900">
            Your Projects ({projects.length})
          </h2>

          {projects.length === 0 ? (
            <p className="text-gray-500">
              No projects added yet.
            </p>
          ) : (
            <div className="space-y-4">

              {projects.map((project) => (
                <div
                  key={project.id}
                  className="rounded-xl border border-gray-200 p-5"
                >

                  <div className="flex flex-wrap items-start justify-between gap-4">

                    <div>
                      <h3 className="font-bold text-gray-900">
                        {project.title}
                      </h3>

                      <p className="mt-1 text-sm text-gray-500">
                        {project.description}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-2">
                        {(project.technologies || []).map((technology) => (
                          <span
                            key={technology}
                            className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600"
                          >
                            {technology}
                          </span>
                        ))}
                      </div>

                      <span
                        className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                          project.is_published
                            ? "bg-green-100 text-green-700"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {project.is_published ? "Published" : "Draft"}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2">

                      <button
                        onClick={() => editProject(project)}
                        className="rounded-lg border border-blue-200 px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => togglePublish(project)}
                        className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
                      >
                        {project.is_published ? "Unpublish" : "Publish"}
                      </button>

                      <button
                        onClick={() => deleteProject(project.id)}
                        className="rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
                      >
                        Delete
                      </button>

                    </div>
                  </div>
                </div>
              ))}

            </div>
          )}
        </div>

      </div>
    </main>
  );
}
