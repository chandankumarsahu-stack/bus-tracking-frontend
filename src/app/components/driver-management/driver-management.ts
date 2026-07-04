import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DriverService } from '../../services/driver.service';

@Component({
  selector: 'app-driver-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './driver-management.html',
  styleUrls: ['./driver-management.css']
})
export class DriverManagement implements OnInit {

  drivers: any[] = [];

  driver = {
    id: 0,
    driverName: '',
    phone: '',
    licenseNumber: '',
    address: '',
    status: 'ACTIVE'
  };

  editMode = false;

  constructor(private service: DriverService) {}

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.service.getAll().subscribe((res: any) => {
      this.drivers = res;
    });
  }

  save() {

    if (this.editMode) {

      this.service.update(this.driver.id, this.driver).subscribe(() => {

        this.reset();

        this.load();

      });

    } else {

      this.service.add(this.driver).subscribe(() => {

        this.reset();

        this.load();

      });

    }

  }

  edit(driver: any) {

    this.editMode = true;

    this.driver = { ...driver };

  }

  delete(id: number) {

    if (confirm("Delete Driver?")) {

      this.service.delete(id).subscribe(() => {

        this.load();

      });

    }

  }

  reset() {

    this.editMode = false;

    this.driver = {

      id: 0,
      driverName: '',
      phone: '',
      licenseNumber: '',
      address: '',
      status: 'ACTIVE'

    };

  }

}