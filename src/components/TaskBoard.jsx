import React, { useState } from 'react';
import { Plus, MoreVertical, MessageSquare, Paperclip, Clock } from 'lucide-react';
import './TaskBoard.css';

const initialTasks = {
  todo: [
    { id: 't1', title: 'Design landing page', priority: 'High', comments: 3, attachments: 2, dueDate: 'Today' },
    { id: 't2', title: 'Setup database schema', priority: 'Medium', comments: 1, attachments: 0, dueDate: 'Tomorrow' },
  ],
  inProgress: [
    { id: 't3', title: 'Implement authentication', priority: 'High', comments: 5, attachments: 1, dueDate: 'Tomorrow' },
  ],
  done: [
    { id: 't4', title: 'Project initialization', priority: 'Low', comments: 0, attachments: 0, dueDate: 'Yesterday' },
    { id: 't5', title: 'Create wireframes', priority: 'Medium', comments: 8, attachments: 4, dueDate: 'Yesterday' },
  ]
};

const TaskCard = ({ task }) => {
  const getPriorityBadge = (priority) => {
    switch(priority) {
      case 'High': return <span className="badge badge-danger">High</span>;
      case 'Medium': return <span className="badge badge-warning">Medium</span>;
      case 'Low': return <span className="badge badge-info">Low</span>;
      default: return null;
    }
  };

  return (
    <div className="task-card card-hover animate-fade-in">
      <div className="task-card-header">
        {getPriorityBadge(task.priority)}
        <button className="btn-icon text-muted"><MoreVertical size={16} /></button>
      </div>
      <h4 className="task-title">{task.title}</h4>
      <div className="task-card-footer">
        <div className="task-meta">
          {task.comments > 0 && (
            <span className="meta-item"><MessageSquare size={14} /> {task.comments}</span>
          )}
          {task.attachments > 0 && (
            <span className="meta-item"><Paperclip size={14} /> {task.attachments}</span>
          )}
        </div>
        <div className="task-meta">
          <span className="meta-item"><Clock size={14} /> {task.dueDate}</span>
        </div>
      </div>
    </div>
  );
};

const TaskBoard = () => {
  const [tasks] = useState(initialTasks);

  return (
    <div className="task-board animate-fade-in">
      <div className="task-board-header">
        <div>
          <h1 className="h1">Task Board</h1>
          <p className="text-muted">Manage your project tasks</p>
        </div>
        <div className="task-board-actions">
          <button className="btn btn-secondary">Filter</button>
          <button className="btn btn-primary">
            <Plus size={18} />
            <span>Add Task</span>
          </button>
        </div>
      </div>

      <div className="kanban-board">
        <div className="kanban-column">
          <div className="kanban-column-header">
            <h3 className="h3 flex items-center gap-2">
              To Do <span className="column-count">{tasks.todo.length}</span>
            </h3>
            <button className="btn-icon"><Plus size={18} /></button>
          </div>
          <div className="kanban-column-content">
            {tasks.todo.map(task => <TaskCard key={task.id} task={task} />)}
          </div>
        </div>

        <div className="kanban-column">
          <div className="kanban-column-header">
            <h3 className="h3 flex items-center gap-2">
              In Progress <span className="column-count">{tasks.inProgress.length}</span>
            </h3>
            <button className="btn-icon"><Plus size={18} /></button>
          </div>
          <div className="kanban-column-content">
            {tasks.inProgress.map(task => <TaskCard key={task.id} task={task} />)}
          </div>
        </div>

        <div className="kanban-column">
          <div className="kanban-column-header">
            <h3 className="h3 flex items-center gap-2">
              Done <span className="column-count">{tasks.done.length}</span>
            </h3>
            <button className="btn-icon"><Plus size={18} /></button>
          </div>
          <div className="kanban-column-content">
            {tasks.done.map(task => <TaskCard key={task.id} task={task} />)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskBoard;
