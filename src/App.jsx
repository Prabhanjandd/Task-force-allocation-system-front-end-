import React, { useState } from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import Dashboard from './components/Dashboard.jsx';
import AgentList from './components/AgentList.jsx';
import TaskList from './components/TaskList.jsx';
import TaskAssignment from './components/TaskAssignment.jsx';
import { agents as initialAgents, tasks as initialTasks } from './mockData.js';

function App() {
  const [agents, setAgents] = useState(initialAgents);
  const [tasks, setTasks] = useState(initialTasks);

  return (
    <Router>
      <div className="container">
        <header>
          <h1>Task Force Allocation System</h1>
          <nav>
            <ul>
              <li>
                <Link to="/">Dashboard</Link>
              </li>
              <li>
                <Link to="/agents">Agents</Link>
              </li>
              <li>
                <Link to="/tasks">Tasks</Link>
              </li>
              <li>
                <Link to="/assign">Assign Task</Link>
              </li>
            </ul>
          </nav>
        </header>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard agents={agents} tasks={tasks} />} />
            <Route path="/agents" element={<AgentList agents={agents} />} />
            <Route path="/tasks" element={<TaskList tasks={tasks} />} />
            <Route path="/assign" element={<TaskAssignment agents={agents} tasks={tasks} setTasks={setTasks} />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
