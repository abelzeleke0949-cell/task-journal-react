import { useState } from 'react';
import './index.css';

// Import our brand new custom components!
import Header from './components/Header';
import FormArea from './components/FormArea';
import TaskList from './components/TaskList';

export default function App() {
  const [tasks, setTasks] = useState([
    { id: 1, name: "Review GIS spatial network maps", date: "2026-05-24", status: "Active" },
    { id: 2, name: "Complete React front-end dashboard", date: "2026-05-22", status: "Done" }
  ]);

  // Adds a task sent from the FormArea component
  const handleAddTask = (incomingTask) => {
    const newTask = {
      id: Date.now(),
      name: incomingTask.name,
      date: incomingTask.date || "No due date",
      status: incomingTask.status
    };
    setTasks([...tasks, newTask]);
  };

  // Removes a task when triggered inside the TaskList component
  const handleDeleteTask = (idToDelete) => {
    setTasks(tasks.filter(task => task.id !== idToDelete));
  };

  return (
    <div className="container">
      <Header />

      <FormArea onAddTask={handleAddTask} />

      <TaskList tasks={tasks} onDeleteTask={handleDeleteTask} />

      <footer>
        stay focused.
      </footer>
    </div>
  );
}