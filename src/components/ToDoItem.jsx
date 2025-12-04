function ToDoItem({ task, removeTask, toggleTask }) {
    return (
        <div className={`todo-item ${task.completed ? 'completed' : ''}`}>
            <div className="task-content">
                <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                    className="checkbox"
                />
                <span
                    className="task-text"
                    onClick={() => toggleTask(task.id)}
                >
                    {task.text}
                </span>
            </div>
            <button
                onClick={() => removeTask(task.id)}
                className="delete-btn"
                title="Удалить задачу"
            >
                ❌
            </button>
        </div>
    );
}

export default ToDoItem;