import { useState } from 'react';

export default function FormArea({ onAddTask }) {
    const [taskInput, setTaskInput] = useState('');
    const [statusInput, setStatusInput] = useState('');
    const [dateInput, setDateInput] = useState('');

    const handleSubmit = () => {
        if (!taskInput.trim() || !statusInput) {
            alert("Please fill in both the task name and select a status!");
            return;
        }

        onAddTask({
            name: taskInput,
            status: statusInput,
            date: dateInput
        });

        // Clear inputs
        setTaskInput('');
        setStatusInput('');
        setDateInput('');
    };

    return (
        <div className="form-area">
            <div>
                <label className="field-label" htmlFor="taskInput">Task</label>
                <input
                    type="text"
                    id="taskInput"
                    placeholder="What needs to be done?"
                    value={taskInput}
                    onChange={(e) => setTaskInput(e.target.value)}
                />
            </div>

            <div className="field-row">
                <div>
                    <label className="field-label" htmlFor="statusInput">Status</label>
                    <select
                        id="statusInput"
                        value={statusInput}
                        onChange={(e) => setStatusInput(e.target.value)}
                    >
                        <option value="">— pick one —</option>
                        <option value="Active">Active</option>
                        <option value="Done">Done</option>
                    </select>
                </div>
                <div>
                    <label className="field-label" htmlFor="date">Due Date</label>
                    <input
                        type="date"
                        id="date"
                        value={dateInput}
                        onChange={(e) => setDateInput(e.target.value)}
                    />
                </div>
            </div>

            <button id="addBtn" onClick={handleSubmit}>+ Add Entry</button>
        </div>
    );
}