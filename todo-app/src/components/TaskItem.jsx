"use client"
import { useState } from "react";

export default function TaskItem({ todo, onDelete, onToggle, onUpdate }) {
  const [editingMode, setEditingMode] = useState(false);
  const [taskValue, setTaskValue] = useState(todo.text);

  const saveTask = () => {
    if (!taskValue.trim()) return;
    onUpdate(todo.id, taskValue.trim());
    setEditingMode(false);
  };

  return (
    <div className={`card mb-2 ${todo.completed ? "bg-light" : "bg-white"}`}>
      <div className="card-body d-flex justify-content-between align-items-center">
        {editingMode ? (
          <div className="d-flex w-100 gap-2">
            <input
              type="text"
              value={taskValue}
              onChange={(e) => setTaskValue(e.target.value)}
              className="form-control"
            />
            <button onClick={saveTask} className="btn btn-success btn-sm">Kaydet</button>
            <button onClick={() => setEditingMode(false)} className="btn btn-secondary btn-sm">İptal</button>
          </div>
        ) : (
          <>
            <div className="d-flex align-items-center flex-grow-1 gap-2">
              <input
                type="checkbox"
                className="form-check-input"
                checked={todo.completed}
                onChange={() => onToggle(todo.id)}
              />
              {/* Artık çizgi gelmeyecek */}
              <span>{todo.text}</span>
            </div>
            <div className="d-flex gap-1">
              <button onClick={() => setEditingMode(true)} className="btn btn-warning btn-sm">Düzenle</button>
              <button onClick={() => onDelete(todo.id)} className="btn btn-danger btn-sm">Sil</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}