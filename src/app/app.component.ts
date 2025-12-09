import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BehaviorSubject, interval } from 'rxjs';
import { throttle, throttleTime } from 'rxjs/operators';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})


export class AppComponent implements OnInit {
  title = 'RXJS';


  timer = new BehaviorSubject<number>(0);


  /**
   * Initializes the component.
   * Sets up a subscription to the timer observable, which throttles
   * the emission of values to once every 2 seconds.
   * Also sets up an interval to increment the timer value every second.
   */
  ngOnInit(): void {
    this.timer
      .pipe(throttle(val => interval(2000)))
      // .pipe(throttleTime(2000))
      .subscribe((timePassed) => {
        console.log(`Time passed: ${timePassed} seconds`);
      });


    // this.timer.next(1);
    // this.timer.next(2);
    // this.timer.next(3);


    setInterval(() => {
      let newValue = this.timer.value + 1000;
      this.timer.next(newValue);
    }, 1000);
  }
}
