import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TaskService } from './task.service';

describe('TaskService', () => {
  let svc: TaskService; let http: HttpTestingController;
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    svc = TestBed.inject(TaskService); http = TestBed.inject(HttpTestingController);
  });
  afterEach(() => http.verify());

  it('gets tasks with query params', () => {
    svc.getTasks('abc', 2, 10).subscribe();
    const r = http.expectOne(req => req.url === svc.url);
    expect(r.request.method).toBe('GET');
    expect(r.request.params.get('search')).toBe('abc');
    r.flush({ tasks: [], total: 0 });
  });
  it('creates a task', () => {
    svc.create({ assignedTo: 'User 1', status: 'Not Started', priority: 'Low' }).subscribe();
    const r = http.expectOne(svc.url); expect(r.request.method).toBe('POST'); r.flush({});
  });
  it('updates a task', () => {
    svc.update('1', { assignedTo: 'User 1', status: 'Completed', priority: 'Low' }).subscribe();
    const r = http.expectOne(svc.url + '/1'); expect(r.request.method).toBe('PUT'); r.flush({});
  });
  it('deletes a task', () => {
    svc.delete('1').subscribe();
    const r = http.expectOne(svc.url + '/1'); expect(r.request.method).toBe('DELETE'); r.flush({});
  });
});
