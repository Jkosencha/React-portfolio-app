import { useState } from "react";

export default function AddProjectForm({ addProject }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    tech: "",
    image: "",
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.title) return;

    addProject({
      ...form,
      id: Date.now(),
    });

    setForm({ title: "", description: "", tech: "", image: "" });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-mauve-200 p-4 rounded-lg max-w-md mx-auto mt-6"
    >
      <h2 className="p-2 text-xl">Add Project</h2>
      <input
        name="title"
        placeholder="Title"
        value={form.title}
        onChange={handleChange}
        className="w-full p-2 border mb-2 rounded"
      />

      <input
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
        className="w-full p-2 h-24 border mb-2 rounded"
      />

      <input
        name="tech"
        placeholder="Tech Stack"
        value={form.tech}
        onChange={handleChange}
        className="w-full p-2 border mb-2 rounded"
      />

      {/* <input
        name="image"
        placeholder="Image URL"
        value={form.image}
        onChange={handleChange}
        className="w-full p-2 border mb-2 rounded"
      /> */}

      <button className="bg-mauve-700 text-white hover:bg-mauve-100 px-4 py-2 rounded w-full">
        Add Project
      </button>
    </form>
  );
}
