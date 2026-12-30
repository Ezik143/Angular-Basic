import { Component, computed, effect, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-hello',
  styleUrl: './hello.scss',
  templateUrl: './hello.html',
})
export class Hello {
  protected title = 'welcome';
  protected isDisabled = false;

  protected onclick() {
    console.log('button clicked');
    this.isDisabled = !this.isDisabled;
  }

  protected count = signal(0);

  protected double = computed(() => this.count() * 2);

  increamentCounter() {
    this.count.update((value) => value + 1);
  }

  decreaseCounter() {
    this.count.update((value) => value - 1);
  }

  reset() {
    this.count.set(0);
  }

  private readonly countLog = effect(() => console.log('count.data', this.count()));
}
