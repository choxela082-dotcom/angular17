import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

type Todo = {
  id: number;
  title: string;
  completed: boolean;
};

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.scss'],
})
export class App {
  title = signal('TODO App');
  newTodo = signal('');
  todos = signal<Todo[]>([]);

  remaining = computed(() => this.todos().filter((todo) => !todo.completed).length);

  addTodo() {
    const title = this.newTodo().trim();
    if (!title) {
      return;
    }

    this.todos.update((todos) => [
      ...todos,
      { id: Date.now(), title, completed: false },
    ]);
    this.newTodo.set('');
  }

  toggleTodo(id: number) {
    this.todos.update((todos) =>
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  deleteTodo(id: number) {
    this.todos.update((todos) => todos.filter((todo) => todo.id !== id));
  }

  clearCompleted() {
    this.todos.update((todos) => todos.filter((todo) => !todo.completed));
  }

  trackById(index: number, todo: Todo) {
    return todo.id;
  }
}
