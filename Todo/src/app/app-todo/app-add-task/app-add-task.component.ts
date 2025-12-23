import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-add-task',
  standalone: true,
  imports: [FormsModule, MatButtonModule, MatIconModule, MatCardModule],
  templateUrl: './app-add-task.component.html',
  styleUrls: ['./app-add-task.component.css']
})
export class AddTaskComponent {
  @Output() add = new EventEmitter<string>();
  text: string = '';

  submit() {
    const t = this.text?.trim();
    if (!t) return;
    this.add.emit(t);
    this.text = '';
  }
}
