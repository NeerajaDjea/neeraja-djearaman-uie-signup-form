import { Component } from '@angular/core';
import { Signup } from './features/signup/signup';

@Component({
  imports: [Signup],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {}
