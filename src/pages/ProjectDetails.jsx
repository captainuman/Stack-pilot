import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const ProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);

  const [tasks, setTasks] = useState([]);
  const [taskName, setTaskName] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("stackpilot-projects");
    const projects = saved ? JSON.parse(saved) : [];

    const foundProject = projects.find(
      (p) => p.id === Number(id)
    );

    if (!foundProject) {
      navigate("/projects");
    } else {
      setProject(foundProject);
      setTasks(foundProject.tasks || []);
    }
  }, [id, navigate]);

  if (!project) {
    return <div>Loading...</div>;
  }

  const addTask = () => {
    if (!taskName.trim()) return;

    const newTask = {
        id: Date.now(),
        title: taskName,
        status: "todo"
    };

    const updatedTasks = [...tasks, newTask];
    setTasks(updatedTasks);
    setTaskName("");

    const saved = JSON.parse(localStorage.getItem("stackpilot-projects"));
    const updatedProjects = saved.map((p) =>
        p.id === Number(id) ? { ...p, tasks: updatedTasks } : p
    );

    localStorage.setItem(
        "stackpilot-projects",
        JSON.stringify(updatedProjects)
    );
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">{project.name}</h1>

      <p className="text-gray-600 mb-6">{project.description}</p>

      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-3">Project Stats </h2>

        <div className="grid grid-cols-3 gap-6">
          <div>
            <p className="text-gray-500">Total Tasks</p>
            <p className="text-2xl font-bold">0</p>
          </div>

          <div>
            <p className="text-gray-500">Completed</p>
            <p className="text-2xl font-bold">0</p>
          </div>

          <div>
            <p className="text-gray-500">Pending</p>
            <p className="text-2xl font-bold">0</p>
          </div>
        </div>
      </div>

      <div className="mt-10">
        <h2 className="text-2xl font-semibold mb-4"> Tasks </h2>
        <div className="flex gap-3 mb-6">
            <input type="text" placeholder="New Task"
            value={taskName}
            onChange={(e) => setTaskName(e.target.value)}
            className="border p-2 rounded w-64" />

            <button onClick={addTask}
            className="bg-blue-600 text-white px-4 py-2 rounded">
                Add Task
            </button>
        </div>

        <div className="grid gap-4">
            {tasks.map((task) => (
                <div key={task.id}
                className="bg-white p-4 rounded shadow">   
                {task.title}
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;