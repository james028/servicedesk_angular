const statuses = ['OPEN', 'IN_PROGRESS', 'RESOLVED', 'CLOSED'] as const;
const priorities = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'] as const;
const categories = ['HARDWARE', 'SOFTWARE', 'ACCESS', 'NETWORK', 'OTHER'];

export const ticketsMock = Array.from({ length: 500 }, (_, i) => {
  const createdAt = new Date(Date.now() - i * 3_600_000);

  return {
    id: `t_${i + 1}`,
    title: `Ticket ${i + 1}: ${categories[i % categories.length].toLowerCase()} issue`,
    description: 'Example ticket description',
    status: statuses[i % statuses.length],
    priority: priorities[(i * 7) % priorities.length],
    category: categories[i % categories.length],
    reporterId: 'u_1',
    assigneeId: i % 3 === 0 ? 'u_2' : null,
    createdAt: createdAt.toISOString(),
    dueAt: new Date(createdAt.getTime() + 48 * 3_600_000).toISOString(),
  };
});
