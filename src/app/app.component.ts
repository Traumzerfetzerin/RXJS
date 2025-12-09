import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BehaviorSubject } from 'rxjs';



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
   * Initializes the component by subscribing to the timer observable and
   * setting up an interval to increment the timer every second.
   * The timer is incremented by 1000 milliseconds each time the interval
   * is triggered.
   * The timer is then logged to the console with the message "Time passed:
   * {timePassed} seconds".
   */
  ngOnInit(): void {
    this.timer.subscribe((timePassed) => {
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
