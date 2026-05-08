import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SearchBar from "./components/SearchBar";
import ProjectList from "./components/ProjectList";
import AddProjectForm from "./components/AddProjectForm";
import initialProjects from "./data/projects";

function App() {
  const [projects, setProjects] = useState(initialProjects);
  const [search, setSearch] = useState("");

  function addProject(newProject) {
    setProjects([...projects, newProject]);
  }

  const filteredProjects = projects.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-gray-100">
      <Navbar />
      {/* <Hero /> */}

      <AddProjectForm addProject={addProject} />

      <SearchBar search={search} setSearch={setSearch} />

      <ProjectList projects={filteredProjects} />
    </div>
  );
}

export default App;