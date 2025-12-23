import { Component, Input, Output, EventEmitter } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { ToDoItemComponent } from '../to-do-item/to-do-item.component';
import { TodoItem } from '../../todo.service';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [NgFor, NgIf, ToDoItemComponent],
  templateUrl: './app-task-list.component.html',
  styleUrls: ['./app-task-list.component.css']
})
export class TaskListComponent {
 
  @Input() tasks: TodoItem[] = [];

  @Output() delete = new EventEmitter<number>();
  @Output() toggle = new EventEmitter<number>();
}
