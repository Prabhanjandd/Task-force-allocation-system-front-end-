import React from 'react';

const Dashboard = ({ agents, tasks }) => {
  return (
    <div className="card">
      <h2>Dashboard</h2>
      <p>Welcome to the Task Force Allocation System.</p>
      <div>
        <h3>Status Summary</h3>
        <p>Total Agents: {agents.length}</p>
        <p>Total Tasks: {tasks.length}</p>
      </div>
    </div>
  );
};

export default Dashboard;
