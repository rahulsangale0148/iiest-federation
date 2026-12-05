export interface Task {
  _id?: string;
  assignedTo: string;
  status: 'Not Started' | 'In Progress' | 'Completed';
  dueDate?: string | null;
  priority: 'Low' | 'Normal' | 'High';
  description?: string;
}
export interface TaskPage { tasks: Task[]; total: number; }
