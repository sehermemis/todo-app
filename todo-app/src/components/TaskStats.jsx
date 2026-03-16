export default function TaskStats({ tasks }) {
  const totalTasks = tasks.length;

  return (
    <div className="mb-3">
      <div className="card text-center">
        <div className="card-body">
          <h4>{totalTasks}</h4>
          <small>Toplam Görev</small>
        </div>
      </div>
    </div>
  );
}