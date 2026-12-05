import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Task, TaskPage } from './task.model';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private http = inject(HttpClient);
  readonly url = 'http://localhost:3000/api/tasks';

  getTasks(search = '', page = 1, limit = 20): Observable<TaskPage> {
    const params = new HttpParams().set('search', search).set('page', page).set('limit', limit);
    return this.http.get<TaskPage>(this.url, { params });
  }
  create(task: Task): Observable<Task> { return this.http.post<Task>(this.url, task); }
  update(id: string, task: Task): Observable<Task> { return this.http.put<Task>(`${this.url}/${id}`, task); }
  delete(id: string): Observable<unknown> { return this.http.delete(`${this.url}/${id}`); }
}
