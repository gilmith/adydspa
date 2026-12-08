import {Component} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {AdydNavbar} from '@gilmith/components';

@Component({
  imports: [RouterOutlet, AdydNavbar],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {


}
