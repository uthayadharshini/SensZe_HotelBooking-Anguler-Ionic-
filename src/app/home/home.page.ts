import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage implements OnInit {

  constructor(private router: Router) {}

  ngOnInit() {
    // Navigate to welcome page after 5 seconds (5000 ms)
    setTimeout(() => {
      this.router.navigate(['/welcome']);
    }, 5000);
  }
}
