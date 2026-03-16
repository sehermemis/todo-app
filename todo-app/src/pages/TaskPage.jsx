"use client"
import { useState } from "react";
import TaskForm from "../components/TaskForm";
import TaskItem from "../components/TaskItem";
import TaskStats from "../components/TaskStats";

export default function TaskPage() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Alışverişe git", completed: false },
    { id: 2, text: "Spor yap", completed: true },
    { id: 3, text: "Todo uygulaması yap", completed: false }
  ]);

  // Yeni görev ekleme
  const createTask = (value) => {
    const newTask = {
      id: new Date().getTime(),
      text: value,
      completed: false
    };
    setTasks([...tasks, newTask]);
  };

  // Görev silme
  const removeTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  // Görev tamamlanma durumunu değiştirme
  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  // Görev güncelleme
  const updateTask = (id, text) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, text } : task
    ));
  };

  return (
    <div className="container py-5">
      <h1 className="text-center mb-4">Görev Takip Uygulaması</h1>

      {/* Toplam görev */}
      <TaskStats tasks={tasks} />

      {/* Yeni görev ekleme */}
      <TaskForm onAdd={createTask} />

      {/* Tüm görevler tek listede */}
      {tasks.map(task => (
        <TaskItem
          key={task.id}
          todo={task}
          onDelete={removeTask}
          onToggle={toggleTask}
          onUpdate={updateTask}
        />
      ))}
    </div>
  );
}