import TaskItem from './TaskItem';

const TaskList = ({ tasks, handleDelete, handleToggle }) => {
  return (
    <div className="task-list">
      {tasks.length === 0 ? (
        <p className="no-tasks">No tasks yet. Add one above!</p>
      ) : (
        tasks.map(task => (
          <TaskItem 
            key={task.taskId} 
            task={task} 
            handleDelete={handleDelete}
            handleToggle={handleToggle}
          />
        ))
      )}
    </div>
  );
};

export default TaskList;