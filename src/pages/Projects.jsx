import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Projects = () => {
  const [projects, setProjects] = useState(() => {
  const saved = localStorage.getItem("stackpilot-projects");
  return saved ? JSON.parse(saved) : [] });
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    tasks: [],
  });

  const navigate = useNavigate();

  useEffect(() => {
  localStorage.setItem("stackpilot-projects",JSON.stringify(projects) 
  )},[projects]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleCreate = () => {
    if (!formData.name.trim()) return;

    const newProject = {
      id: Date.now(),
      ...formData,tasks: []
    };

    setProjects([...projects, newProject]);
    setFormData({ name: "", description: "" });
    setIsOpen(false);
  };
  const handleDelete = (id) => {
    const updated = projects.filter((project) => project.id !== id);
    setProjects(updated);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Projects</h1>
        <button onClick={() => setIsOpen(true)}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        > + Create Project </button>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {projects.map((project) => (
          <div
            key={project.id} onClick={() => navigate(`/projects/${project.id}`)}
            className="bg-white p-6 rounded-xl shadow cursor-pointer hover:shadow-lg transition relative">
                
            <button onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(project.id);
                }}
            className="absolute top-3 right-3 text-red-500 hover:text-red-700">
                 ✕
            </button>
            <h2 className="text-xl font-semibold">{project.name}</h2>
            <p className="text-gray-500 mt-2">{project.description}</p>
          </div>
        ))}
      </div>

      {isOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white w-96 p-6 rounded-xl shadow-lg">
            <h2 className="text-xl font-semibold mb-4">Create New Project </h2>

            <input type="text" name="name" placeholder="Project Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border p-2 rounded mb-4"/>

            <textarea name="description" placeholder="Project Description"
            value={formData.description}
            onChange={handleChange}
            className="w-full border p-2 rounded mb-4"/>

            <div className="flex justify-end gap-3">
              <button onClick={() => setIsOpen(false)} className="px-4 py-2 rounded border">
                Cancel
              </button>

              <button
                onClick={handleCreate}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
                Create
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;