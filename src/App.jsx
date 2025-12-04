import { useState, useEffect } from 'react';
import AddTaskForm from './components/AddTaskForm';
import ToDoList from './components/ToDoList';
import './App.css';

function App() {
    const [tasks, setTasks] = useState([]);

    // Загрузка задач из localStorage при монтировании
    useEffect(() => {
        const savedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
        setTasks(savedTasks);
    }, []);

    // Сохранение задач в localStorage при изменении
    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);

    const addTask = (text) => {
        if (text.trim() !== '') {
            const newTask = {
                id: Date.now(),
                text: text.trim(),
                completed: false
            };
            setTasks([...tasks, newTask]);
        }
    };

    const removeTask = (id) => {
        setTasks(tasks.filter(task => task.id !== id));
    };

    const toggleTask = (id) => {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        ));
    };

    const clearAllTasks = () => {
        setTasks([]);
    };

    return (
        <div className="app">
            <div className="container">
                <header className="app-header">
                    <h1>📝 Мои задачи</h1>
                    <p>Управляйте своими задачами эффективно</p>
                </header>

                <AddTaskForm addTask={addTask} />

                <ToDoList
                    tasks={tasks}
                    removeTask={removeTask}
                    toggleTask={toggleTask}
                />

                {tasks.length > 0 && (
                    <div className="actions">
                        <button className="clear-btn" onClick={clearAllTasks}>
                            🗑️ Очистить всё
                        </button>
                        <span className="task-count">
                            Задач: {tasks.length} | Выполнено: {tasks.filter(t => t.completed).length}
                        </span>
                    </div>
                )}
            </div>
        </div>
    );
}

export default App;
