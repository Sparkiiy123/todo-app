import { Component, Input, Output, EventEmitter } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { TodoItem } from '../../todo.service';

@Component({
  selector: 'app-to-do-item',
  standalone: true,
  imports: [MatCardModule, MatCheckboxModule, MatButtonModule, MatIconModule],
  templateUrl: './to-do-item.component.html',
  styleUrls: ['./to-do-item.component.css']
})
export class ToDoItemComponent {
  @Input() task!: TodoItem;
  @Output() delete = new EventEmitter<number>();
  @Output() toggle = new EventEmitter<number>();

  onDelete() { this.delete.emit(this.task.id); }
  onToggle() { this.toggle.emit(this.task.id); }
}
