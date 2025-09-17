import React from 'react';

const AgentList = ({ agents }) => {
  return (
    <div className="card">
      <h2>Agents</h2>
      <ul>
        {agents.map(agent => (
          <li key={agent.id}>
            {agent.name} - Status: {agent.status}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AgentList;
