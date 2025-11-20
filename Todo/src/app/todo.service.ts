import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface TodoItem {
  id: number;
  task: string;
  completed: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private todoListSubject = new BehaviorSubject<TodoItem[]>(this.loadFromStorageSafe());
  public todoList$ = this.todoListSubject.asObservable();

  addTask(task: string): void {
    const trimmed = task?.trim();
    if (!trimmed) return;
    const newItem: TodoItem = {
      id: Date.now(),
      task: trimmed,
      completed: false
    };
    this.updateList([...this.todoListSubject.value, newItem]);
  }

  deleteTask(id: number): void {
    this.updateList(this.todoListSubject.value.filter(item => item.id !== id));
  }

  toggleCompleted(id: number): void {
    this.updateList(this.todoListSubject.value.map(item =>
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  }

  private updateList(list: TodoItem[]): void {
    this.todoListSubject.next(list);
    this.saveToStorageSafe(list);
  }

  private loadFromStorageSafe(): TodoItem[] {
    try {
      if (typeof window === 'undefined' || !('localStorage' in window)) {
        return [];
      }
      const raw = window.localStorage.getItem('todoList');
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      console.error('Failed to load todo list from localStorage:', e);
      return [];
    }
  }

  private saveToStorageSafe(list: TodoItem[]): void {
    try {
      if (typeof window === 'undefined' || !('localStorage' in window)) {
        return;
      }
      window.localStorage.setItem('todoList', JSON.stringify(list));
    } catch (e) {
      console.error('Failed to save todo list to localStorage:', e);
    }
  }
}
