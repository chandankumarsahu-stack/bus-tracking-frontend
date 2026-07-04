import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

import { BusService } from '../../services/bus.service';
import { DriverService } from '../../services/driver.service';
import { ParentService } from '../../services/parent.service';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './admin-dashboard.html',
  styleUrls: ['./admin-dashboard.css']
})
export class AdminDashboard implements OnInit, OnDestroy {

  totalBuses = 0;
  totalDrivers = 0;
  totalParents = 0;
  totalStudents = 0;

  adminName = 'Administrator';

  currentDate = '';

  currentTime = '';

  private timer: any;

  constructor(
    private busService: BusService,
    private driverService: DriverService,
    private parentService: ParentService,
    private studentService: StudentService,
    private router: Router
  ) {}

  ngOnInit(): void {

    this.loadCounts();

    this.updateDateTime();

    this.timer = setInterval(() => {

      this.updateDateTime();

    }, 1000);

  }

  loadCounts() {

    this.busService.getAll().subscribe((data: any) => {
      this.totalBuses = data.length;
    });

    this.driverService.getAll().subscribe((data: any) => {
      this.totalDrivers = data.length;
    });

    this.parentService.getAll().subscribe((data: any) => {
      this.totalParents = data.length;
    });

    this.studentService.getAll().subscribe((data: any) => {
      this.totalStudents = data.length;
    });

  }

  updateDateTime() {

    const now = new Date();

    this.currentDate = now.toDateString();

    this.currentTime = now.toLocaleTimeString();

  }

  logout() {

    localStorage.clear();

    this.router.navigate(['/']);

  }

  ngOnDestroy() {

    clearInterval(this.timer);

  }

}