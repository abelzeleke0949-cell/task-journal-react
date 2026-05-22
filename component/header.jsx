import "./style.css"
<>
    <meta charSet="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>To Do List</title>
    <link rel="stylesheet" href="style.css" />
    <div className="container">
        <header>
            <h1>
                Task<span>.</span>
                <br />
                Journal
            </h1>
            <p className="subtitle">Daily planner &amp; tracker</p>
        </header>
        <div className="form-area">
            <div>
                <label className="field-label" htmlFor="taskInput">
                    Task
                </label>
                <input
                    type="text"
                    id="taskInput"
                    placeholder="What needs to be done?"
                />
            </div>
            <div className="field-row">
                <div>
                    <label className="field-label" htmlFor="statusInput">
                        Status
                    </label>
                    <select id="statusInput">
                        <option value="">— pick one —</option>
                        <option value="Active">Active</option>
                        <option value="Done">Done</option>
                    </select>
                </div>
                <div>
                    <label className="field-label" htmlFor="date">
                        Due Date
                    </label>
                    <input type="date" id="date" />
                </div>
            </div>
            <button id="addBtn" onclick="addTask()">
                + Add Entry
            </button>
        </div>
        <p className="section-label">List of Tasks</p>
        <ul id="taskList" />
        <footer>stay focused.</footer>
    </div>
</>
