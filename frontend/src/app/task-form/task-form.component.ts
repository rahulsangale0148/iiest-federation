import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Task } from '../task.model';
import { TaskService } from '../task.service';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './task-form.component.html'
})
export class TaskFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private svc = inject(TaskService);

  @Input() task: Task | null = null;
  @Output() saved = new EventEmitter<Task>();
  @Output() cancelled = new EventEmitter<void>();

  users = ['User 1', 'User 2', 'User 3', 'User 4'];
  statuses = ['Not Started', 'In Progress', 'Completed'];
  priorities = ['Low', 'Normal', 'High'];
  error = '';

  form = this.fb.group({
    assignedTo: ['User 1', Validators.required],
    status: ['Not Started', Validators.required],
    dueDate: [''],
    priority: ['Normal', Validators.required],
    description: ['']
  });

  get isEdit() { return !!this.task?._id; }

  ngOnInit() {
    if (this.task) {
      this.form.patchValue({
        assignedTo: this.task.assignedTo,
        status: this.task.status,
        priority: this.task.priority,
        description: this.task.description ?? '',
        dueDate: this.task.dueDate ? this.task.dueDate.slice(0, 10) : ''
      });
    }
  }

  save() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const value = this.form.value as Task;
    const call = this.isEdit ? this.svc.update(this.task!._id!, value) : this.svc.create(value);
    call.subscribe({
      next: t => this.saved.emit(t),
      error: e => this.error = e?.error?.message || 'Something went wrong'
    });
  }
}
