import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatCardModule } from '@angular/material/card';
import { TodoService } from './todo.service';
import { AddTaskComponent } from './app-todo/app-add-task/app-add-task.component';
import { TaskListComponent } from './app-todo/app-task-list/app-task-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, MatToolbarModule, MatCardModule, AddTaskComponent, TaskListComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Todo app';
  private todoService = inject(TodoService);
  todoList = this.todoService.todoList;
  loading = this.todoService.loading;

  addTask(text: string) { this.todoService.addTask(text); }
  deleteTask(id: number) { this.todoService.deleteTask(id); }
  toggleCompleted(id: number) { this.todoService.toggleCompleted(id); }
}
