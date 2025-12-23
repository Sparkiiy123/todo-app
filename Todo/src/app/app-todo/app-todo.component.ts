import { Component, inject } from '@angular/core';
import { TodoService } from '../todo.service';
import { AddTaskComponent } from './app-add-task/app-add-task.component';
import { TaskListComponent } from './app-task-list/app-task-list.component';

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [AddTaskComponent, TaskListComponent],
  templateUrl: './app-todo.component.html',
  styleUrls: ['./app-todo.component.css']
})
export class TodoComponent {
  private todoService = inject(TodoService);
  todos = this.todoService.todos;

  constructor() {

    this.todoService.load();
  }

  addTask(text: string) { this.todoService.add(text); }
  deleteTask(id: number) { this.todoService.delete(id); }
  toggleCompleted(id: number) { this.todoService.toggle(id); }
}
