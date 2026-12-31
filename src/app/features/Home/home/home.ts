import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TimelineLite, Back, Power1 } from 'gsap'


@Component({
  imports: [RouterLink ,RouterLinkActive],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
