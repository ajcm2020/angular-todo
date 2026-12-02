import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TodoService } from '../../core/services/todo.service';
import { Todo } from '../../core/models/todo.model';

@Component({
  selector: 'app-todos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todos.component.html',
  styleUrl: './todos.component.css',
})
export class TodosComponent implements OnInit {
  private readonly todoService = inject(TodoService);

  todos = signal<Todo[]>([]);
  newTitle = '';
  editingId: number | null = null;
  editingTitle = '';
  errorMessage = signal<string | null>(null);
  isLoading = signal(false);

  ngOnInit(): void {
    this.loadTodos();
  }

  loadTodos(): void {
    this.isLoading.set(true);
    this.errorMessage.set(null);
    this.todoService.getAll().subscribe({
      next: (todos) => {
        this.todos.set(todos);
        this.isLoading.set(false);
      },
      error: () => {
        this.errorMessage.set('Failed to load todos. Is the mock API running? (cd mock-api && npm start)');
        this.isLoading.set(false);
      },
    });
  }

  addTodo(): void {
    const title = this.newTitle.trim();
    if (!title) return;
    this.todoService.create({ title }).subscribe({
      next: (todo) => {
        this.todos.update(list => [...list, todo]);
        this.newTitle = '';
      },
      error: () => this.errorMessage.set('Failed to create todo.'),
    });
  }

  toggleDone(todo: Todo): void {
    this.todoService.update(todo.id, { done: !todo.done }).subscribe({
      next: (updated) => {
        this.todos.update(list => list.map(t => (t.id === updated.id ? updated : t)));
      },
      error: () => this.errorMessage.set('Failed to update todo.'),
    });
  }

  startEdit(todo: Todo): void {
    this.editingId = todo.id;
    this.editingTitle = todo.title;
  }

  saveEdit(todo: Todo): void {
    const title = this.editingTitle.trim();
    if (!title || title === todo.title) {
      this.cancelEdit();
      return;
    }
    this.todoService.update(todo.id, { title }).subscribe({
      next: (updated) => {
        this.todos.update(list => list.map(t => (t.id === updated.id ? updated : t)));
        this.cancelEdit();
      },
      error: () => this.errorMessage.set('Failed to save edit.'),
    });
  }

  cancelEdit(): void {
    this.editingId = null;
    this.editingTitle = '';
  }

  deleteTodo(id: number): void {
    this.todoService.delete(id).subscribe({
      next: () => {
        this.todos.update(list => list.filter(t => t.id !== id));
      },
      error: () => this.errorMessage.set('Failed to delete todo.'),
    });
  }
}
