import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  newTask = '';
  tasks: { title: string; done: boolean }[] = [];

  addTask() {
  if (this.newTask.trim()) {
    this.tasks.push({ title: this.newTask, done: false });
    this.newTask = '';
    this.saveTasks(); // ← yeh add karo
  }
}

toggleTask(index: number) {
  this.tasks[index].done = !this.tasks[index].done;
  this.saveTasks(); // ← yeh add karo
}

deleteTask(index: number) {
  this.tasks.splice(index, 1);
  this.saveTasks(); // ← yeh add karo
}
  constructor() {
  const saved = localStorage.getItem('tasks');
  if (saved) this.tasks = JSON.parse(saved);
}

saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(this.tasks));
}
}