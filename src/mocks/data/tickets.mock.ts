export const ticketsMock = Array.from({ length: 120 }, (_, index) => ({
  id: `t_${index + 1}`,
  title: `Ticket ${index + 1}`,
  description: 'Example ticket description',
  status: 'OPEN',
  priority: 'MEDIUM',
  category: 'HARDWARE',
  reporterId: 'u_1',
  assigneeId: index % 2 === 0 ? 'u_2' : null,
  createdAt: new Date().toISOString(),
  dueAt: new Date().toISOString()
}));
