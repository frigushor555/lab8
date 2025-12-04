import ToDoItem from './ToDoItem';

function ToDoList({ tasks, removeTask, toggleTask }) {
    if (tasks.length === 0) {
        return (
            <div className="empty-state">
                <p>🎉 Пока нет задач! Добавьте первую задачу выше.</p>
            </div>
        );
    }

    return (
        <div className="todo-list">
            {tasks.map(task => (
                <ToDoItem
                    key={task.id}
                    task={task}
                    removeTask={removeTask}
                    toggleTask={toggleTask}
                />
            ))}
        </div>
    );
}

export default ToDoList;