import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Todo, CreateTodoDto, UpdateTodoDto } from '../models/todo.model';

@Injectable({ providedIn: 'root' })
export class TodoService {
  private todos: Todo[] = [
    { id: 1, title: 'Buy groceries', done: false },
    { id: 2, title: 'Walk the dog', done: true },
    { id: 3, title: 'Read a book', done: false },
  ];
  private nextId = 4;

  getAll(): Observable<Todo[]> {
    return of([...this.todos]);
  }

  create(dto: CreateTodoDto): Observable<Todo> {
    const todo: Todo = { id: this.nextId++, title: dto.title, done: false };
    this.todos.push(todo);
    return of({ ...todo });
  }

  update(id: number, dto: UpdateTodoDto): Observable<Todo> {
    const index = this.todos.findIndex(t => t.id === id);
    this.todos[index] = { ...this.todos[index], ...dto };
    return of({ ...this.todos[index] });
  }

  delete(id: number): Observable<void> {
    this.todos = this.todos.filter(t => t.id !== id);
    return of(undefined);
  }
}
