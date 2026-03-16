"use client"
import { useState } from "react";

export default function TaskForm({ onAdd }) {
  const [taskInput, setTaskInput] = useState("");

  const submitTask = (e) => {
    e.preventDefault();
    if (!taskInput.trim()) return;
    onAdd(taskInput.trim());
    setTaskInput("");
  };

  return (
    <form onSubmit={submitTask} className="mb-4">
      <div className="input-group">
        <input
          type="text"
          value={taskInput}
          onChange={(e) => setTaskInput(e.target.value)}
          placeholder="Yeni görev ekle..."
          className="form-control"
        />
        <button type="submit" className="btn btn-primary">Ekle</button>
      </div>
    </form>
  );
}