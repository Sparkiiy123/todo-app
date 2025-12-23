import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface TodoItem {
  id: number;
  title: string;
  isDone: boolean;
}

@Injectable({ providedIn: 'root' })
export class TodoService {
  private apiUrl = 'http://localhost:5290/api/todoitems';

  // Signal
  todoList = signal<TodoItem[]>([]);
  loading = signal(false);

  constructor(private http: HttpClient) {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.http.get<TodoItem[]>(this.apiUrl).subscribe({
      next: (data) => {
        this.todoList.set(data ?? []);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Load error', err);
        this.todoList.set([]);
        this.loading.set(false);
      }
    });
  }

  addTask(title: string): void {
    const trimmed = title?.trim();
    if (!trimmed) return;
    const payload = { title: trimmed, isDone: false };
    this.http.post<TodoItem>(this.apiUrl, payload).subscribe({
      next: (created) => {

        this.load();
      },
      error: (err) => console.error('Add error', err)
    });
  }

  deleteTask(id: number): void {
    this.http.delete(`${this.apiUrl}/${id}`).subscribe({
      next: () => {

        this.todoList.update(list => list.filter(t => t.id !== id));
      },
      error: (err) => console.error('Delete error', err)
    });
  }

  toggleCompleted(id: number): void {
    const item = this.todoList().find(t => t.id === id);
    if (!item) return;
    const updated = { ...item, isDone: !item.isDone };
    this.http.put<TodoItem>(`${this.apiUrl}/${id}`, updated).subscribe({
      next: () => {
        this.todoList.update(list => list.map(t => t.id === id ? updated : t));
      },
      error: (err) => console.error('Toggle error', err)
    });
  }
}
