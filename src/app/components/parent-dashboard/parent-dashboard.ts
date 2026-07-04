import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { LocationService } from '../../services/location.service';
import { WebSocketService } from '../../services/websocket.service';

@Component({
  selector: 'app-parent-dashboard',
  standalone: true,
  templateUrl: './parent-dashboard.html',
  styleUrls: ['./parent-dashboard.css']
})
export class ParentDashboard implements OnInit {

  parentName = "Parent";

  childName = "Rahul";

  className = "8th Standard";

  busNumber = "PB10AB1234";

  driverName = "Rahul Kumar";

  driverPhone = "9876543210";

  schoolName = "ABC Public School";

  latitude = 0;

  longitude = 0;

  speed = 0;

  eta = "Calculating...";

  lastUpdated = "";

  constructor(
    private locationService: LocationService,
    private websocket: WebSocketService,
    private router: Router
  ) {}

  ngOnInit(): void {

    this.loadLatestLocation();

    this.startLiveTracking();

  }

  loadLatestLocation() {

    this.locationService.latest(1).subscribe({

      next: (res: any) => {

        this.latitude = res.latitude;
        this.longitude = res.longitude;
        this.speed = res.speed;

        this.lastUpdated = new Date().toLocaleTimeString();

      }

    });

  }

  startLiveTracking() {

    this.websocket.connect(1, (message: any) => {

      this.latitude = message.latitude;

      this.longitude = message.longitude;

      this.speed = message.speed;

      this.lastUpdated = new Date().toLocaleTimeString();

      this.calculateETA();

    });

  }

  calculateETA() {

    this.eta = "5 Minutes";

  }

  openMap() {

    this.router.navigate(['/map']);

  }

  logout() {

    localStorage.clear();

    this.router.navigate(['/']);

  }

}