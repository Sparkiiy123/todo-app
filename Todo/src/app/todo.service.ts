import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';


export interface TodoItem {
  id: number;
  title: string;
  isDone: boolean;
}

@Injectable({ providedIn: 'root' })
export class TodoService {
  private apiUrl = 'http://localhost:5290/api/todoitems';
  private todoListSubject = new BehaviorSubject<TodoItem[]>([]);
  public todoList$ = this.todoListSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadFromBackend();
  }

  private loadFromBackend(): void {
    this.http.get<TodoItem[]>(this.apiUrl).subscribe({
      next: (data) => this.todoListSubject.next(data),
      error: (err) => console.error('Failed to load todos', err)
    });
  }

  addTask(title: string): void {
    const trimmed = title?.trim();
    if (!trimmed) return;

    const newItem: Partial<TodoItem> = { title: trimmed, isDone: false };
    this.http.post<TodoItem>(this.apiUrl, newItem).subscribe({
      next: () => this.loadFromBackend(),
      error: (err) => console.error('Failed to add todo', err)
    });
  }

  deleteTask(id: number): void {
    this.http.delete(`${this.apiUrl}/${id}`).subscribe({
      next: () => this.loadFromBackend(),
      error: (err) => console.error('Failed to delete todo', err)
    });
  }

  toggleCompleted(id: number): void {
    const item = this.todoListSubject.value.find(t => t.id === id);
    if (!item) return;

    const updated: TodoItem = { ...item, isDone: !item.isDone };

    this.http.put<TodoItem>(`${this.apiUrl}/${id}`, updated).subscribe({
      next: () => this.loadFromBackend(),
      error: (err) => console.error('Failed to update todo', err)
    });
  }
}
