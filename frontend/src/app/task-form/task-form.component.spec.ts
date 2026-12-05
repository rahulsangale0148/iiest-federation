import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { of } from 'rxjs';
import { TaskFormComponent } from './task-form.component';
import { TaskService } from '../task.service';

describe('TaskFormComponent', () => {
  let fixture: ComponentFixture<TaskFormComponent>;
  let comp: TaskFormComponent;
  let svc: TaskService;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [TaskFormComponent], providers: [provideHttpClient(), provideHttpClientTesting()] });
    fixture = TestBed.createComponent(TaskFormComponent);
    comp = fixture.componentInstance;
    svc = TestBed.inject(TaskService);
    fixture.detectChanges();
  });

  it('has default values', () => {
    expect(comp.form.value.status).toBe('Not Started');
    expect(comp.form.value.priority).toBe('Normal');
  });
  it('is invalid when assignedTo is empty', () => {
    comp.form.patchValue({ assignedTo: '' });
    expect(comp.form.invalid).toBeTrue();
  });
  it('calls create on save for a new task', () => {
    const spy = spyOn(svc, 'create').and.returnValue(of({} as any));
    comp.save();
    expect(spy).toHaveBeenCalled();
  });
  it('calls update on save for an existing task', () => {
    comp.task = { _id: '1', assignedTo: 'User 2', status: 'Completed', priority: 'Low' };
    const spy = spyOn(svc, 'update').and.returnValue(of({} as any));
    comp.save();
    expect(spy).toHaveBeenCalledWith('1', jasmine.anything());
  });
  it('emits cancelled', () => {
    const spy = jasmine.createSpy();
    comp.cancelled.subscribe(spy);
    comp.cancelled.emit();
    expect(spy).toHaveBeenCalled();
  });
});
