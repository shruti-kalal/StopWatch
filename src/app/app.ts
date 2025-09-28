import { Component, OnDestroy } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnDestroy {
  time: number = 0;          // in seconds
  running: boolean = false;  
  subscription?: Subscription;

  start() {
    if (!this.running) {
      this.running = true;
      this.subscription = interval(1000).subscribe(() => {
        this.time++;
      });
    }
  }

  stop() {
    this.running = false;
    this.subscription?.unsubscribe();
  }

  reset() {
    this.stop();
    this.time = 0;
  }

  // Convert seconds -> mm:ss
  get formattedTime(): string {
    const minutes = Math.floor(this.time / 60);
    const seconds = this.time % 60;
    return `${this.pad(minutes)}:${this.pad(seconds)}`;
  }

  private pad(num: number): string {
    return num < 10 ? '0' + num : num.toString();
  }

  ngOnDestroy() {
    this.subscription?.unsubscribe();
  }
}
