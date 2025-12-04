import { useState } from 'react';

function AddTaskForm({ addTask }) {
    const [inputValue, setInputValue] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        addTask(inputValue);
        setInputValue('');
    };

    return (
        <form className="add-task-form" onSubmit={handleSubmit}>
            <div className="input-group">
                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Введите новую задачу..."
                    className="task-input"
                />
                <button type="submit" className="add-btn">
                    ➕ Добавить
                </button>
            </div>
        </form>
    );
}

export default AddTaskForm;