import { Component, ElementRef, ViewChild, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AsyncPipe, NgClass, NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { TodoService } from './todo.service';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  imports: [
    NgFor,
    NgClass,
    AsyncPipe,
    FormsModule,
    MatButtonModule,
    MatIconModule,
    MatCheckboxModule,
    MatSlideToggleModule,
    MatToolbarModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule
  ]
})
export class AppComponent {
  title = 'Todo app';
  @ViewChild('todoText', { static: true }) todoInputRef!: ElementRef<HTMLInputElement>;

  private todoService = inject(TodoService);
  todoList$ = this.todoService.todoList$;

  addTask(text: string): void {
    this.todoService.addTask(text);
    try {
      this.todoInputRef.nativeElement.value = '';
    } catch {}
  }

  deleteTask(id: number): void {
    this.todoService.deleteTask(id);
  }

  toggleCompleted(id: number): void {
    this.todoService.toggleCompleted(id);
  }
}
