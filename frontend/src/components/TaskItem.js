const TaskItem = ({ task, handleDelete, handleToggle }) => {
  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-content">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => handleToggle(task._id)}
          className="task-checkbox"
        />
        <span className="task-text">{task.text}</span>
      </div>
      <button 
        onClick={() => handleDelete(task._id)}
        className="delete-btn"
      >
        Delete
      </button>
    </div>
  );
};

export default TaskItem;