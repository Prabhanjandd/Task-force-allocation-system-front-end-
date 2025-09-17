export const agents = [
  { id: 1, name: 'Agent Smith', status: 'active' },
  { id: 2, name: 'Agent Jones', status: 'active' },
  { id: 3, name: 'Agent Brown', status: 'inactive' },
];

export const tasks = [
  { id: 1, title: 'Investigate the anomaly', status: 'in-progress', agentId: 1 },
  { id: 2, title: 'Secure the perimeter', status: 'pending', agentId: null },
  { id: 3, title: 'Debrief the witness', status: 'completed', agentId: 2 },
];
