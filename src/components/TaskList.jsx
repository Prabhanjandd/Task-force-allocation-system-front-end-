import React from 'react';

const TaskList = ({ tasks }) => {
  return (
    <div className="card">
      <h2>Tasks</h2>
      <ul>
        {tasks.map(task => (
          <li key={task.id}>
            {task.title} - Status: {task.status}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskList;
