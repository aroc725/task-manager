import { useEffect, useState } from 'react';
import TaskList from './components/TaskList';
import AddTaskForm from './components/AddTaskForm';
import './App.css';

const App = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_BASE_URL = 'http://localhost:3001/api/tasks';

  // Fetch tasks when component mounts
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await fetch(API_BASE_URL);
      if (!response.ok) {
        throw new Error('Failed to fetch tasks');
      }
      const data = await response.json();
      setTasks(data);
      console.log("fetchTasks: tasks = " + tasks);
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching tasks:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTask = async (text) => {
    try {
      const response = await fetch(API_BASE_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text, completed: false }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to add task');
      }
      
      const newTask = await response.json();
      setTasks(prevTasks => [...prevTasks, newTask]);
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error('Error adding task:', err);
    }
  };

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'DELETE',
      });
      
      if (!response.ok) {
        console.log("response status text = " + response.statusText);
        throw new Error('Failed to delete task');
      }
      
      setTasks(prevTasks => prevTasks.filter(task => task._id !== id));
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error('Error deleting task:', err);
    }
  };

  const handleToggle = async (id) => {
    try {
      const taskToUpdate = tasks.find(task => task._id === id);
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          ...taskToUpdate, 
          completed: !taskToUpdate.completed 
        }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to update task');
      }
      
      const updatedTask = await response.json();
      setTasks(prevTasks => 
        prevTasks.map(task => 
          task._id === id ? updatedTask : task
        )
      );
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error('Error updating task:', err);
    }
  };

  return (
    <div className="app">
      <div className="container">
        <h1 className="app-title">Task Manager</h1>
        
        {error && (
          <div className="error-message">
            Error: {error}
          </div>
        )}

        <AddTaskForm handleAddTask={handleAddTask} />

        {loading ? (
          <div className="loading">Loading tasks...</div>
        ) : (
          <TaskList 
            tasks={tasks} 
            handleDelete={handleDelete}
            handleToggle={handleToggle}
          />
        )}

        <div className="stats">
          <p>
            Total: {tasks.length} | 
            Completed: {tasks.filter(task => task.completed).length} | 
            Remaining: {tasks.filter(task => !task.completed).length}
          </p>
        </div>
      </div>
    </div>
  );
};

export default App;