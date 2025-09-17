import React, { useState } from 'react';

const TaskAssignment = ({ agents, tasks, setTasks }) => {
  const [selectedAgent, setSelectedAgent] = useState('');
  const [selectedTask, setSelectedTask] = useState('');

  const handleAssignTask = () => {
    if (!selectedAgent || !selectedTask) {
      alert('Please select an agent and a task.');
      return;
    }

    const updatedTasks = tasks.map(task =>
      task.id === parseInt(selectedTask)
        ? { ...task, agentId: parseInt(selectedAgent), status: 'assigned' }
        : task
    );

    setTasks(updatedTasks);
    alert(`Task assigned successfully!`);
  };

  return (
    <div className="card">
      <h2>Assign Task</h2>
      <div>
        <label>Select Agent: </label>
        <select onChange={e => setSelectedAgent(e.target.value)}>
          <option value="">--Select Agent--</option>
          {agents.filter(agent => agent.status === 'active').map(agent => (
            <option key={agent.id} value={agent.id}>
              {agent.name}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label>Select Task: </label>
        <select onChange={e => setSelectedTask(e.target.value)}>
          <option value="">--Select Task--</option>
          {tasks.filter(task => task.status === 'pending').map(task => (
            <option key={task.id} value={task.id}>
              {task.title}
            </option>
          ))}
        </select>
      </div>
      <button onClick={handleAssignTask}>Assign Task</button>
    </div>
  );
};

export default TaskAssignment;
