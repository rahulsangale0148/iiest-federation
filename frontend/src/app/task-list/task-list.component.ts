import { Component, OnInit, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Task } from '../task.model';
import { TaskService } from '../task.service';
import { TaskFormComponent } from '../task-form/task-form.component';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [DatePipe, FormsModule, TaskFormComponent],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.css'
})
export class TaskListComponent implements OnInit {
  private svc = inject(TaskService);

  tasks: Task[] = [];
  total = 0;
  page = 1;
  limit = 20;
  search = '';
  menuOpenId: string | null = null;
  showForm = false;
  editing: Task | null = null;
  deleting: Task | null = null;

  get lastPage() { return Math.max(Math.ceil(this.total / this.limit), 1); }

  ngOnInit() { this.load(); }

  load() {
    this.svc.getTasks(this.search, this.page, this.limit).subscribe(r => { this.tasks = r.tasks; this.total = r.total; });
  }
  onSearch() { this.page = 1; this.load(); }
  refresh() { this.search = ''; this.page = 1; this.load(); }
  go(p: number) { this.page = Math.min(Math.max(p, 1), this.lastPage); this.load(); }
  onLimitChange() { if (!this.limit || this.limit < 1) this.limit = 20; this.page = 1; this.load(); }

  toggleMenu(t: Task) { this.menuOpenId = this.menuOpenId === t._id ? null : t._id!; }
  newTask() { this.editing = null; this.showForm = true; }
  edit(t: Task) { this.editing = t; this.showForm = true; this.menuOpenId = null; }
  askDelete(t: Task) { this.deleting = t; this.menuOpenId = null; }
  confirmDelete() {
    if (!this.deleting?._id) return;
    this.svc.delete(this.deleting._id).subscribe(() => { this.deleting = null; this.load(); });
  }
  onSaved() { this.showForm = false; this.editing = null; this.load(); }
  onCancelled() { this.showForm = false; this.editing = null; }
}
