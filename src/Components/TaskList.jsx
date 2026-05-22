export default function TaskList({ tasks, onDeleteTask }) {
    return (
        <>
            <p className="section-label">List of Tasks</p>
            <ul id="taskList">
                {tasks.length === 0 ? (
                    <p className="empty-note">Your journal is empty. Rest up or add a task!</p>
                ) : (
                    tasks.map((task) => (
                        <li key={task.id}>
                            <span className="task-name">{task.name}</span>
                            <span className="task-date">{task.date}</span>
                            <span className={`task-status ${task.status === 'Active' ? 'status-active' : 'status-done'}`}>
                                {task.status}
                            </span>
                            <button className="delete-btn" onClick={() => onDeleteTask(task.id)}>
                                ✕
                            </button>
                        </li>
                    ))
                )}
            </ul>
        </>
    );
}