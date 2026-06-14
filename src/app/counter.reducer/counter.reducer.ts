import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { Store } from '@ngrx/store';
import { increment, decrement, reset } from './counter.actions';

@Component({
  selector: 'app-counter-reducer',
  imports: [AsyncPipe],
  templateUrl: './counter.reducer.html',
  styleUrl: './counter.reducer.scss',
})
export class CounterReducer {
  private store = inject(Store<{ counter: number }>);
  counter$ = this.store.select('counter');

  increment() {
    this.store.dispatch(increment());
  }

  decrement() {
    this.store.dispatch(decrement());
  }

  reset() {
    this.store.dispatch(reset());
  }
}
