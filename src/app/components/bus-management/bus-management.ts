import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { BusService } from '../../services/bus.service';

@Component({
  selector: 'app-bus-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './bus-management.html',
  styleUrls: ['./bus-management.css']
})
export class BusManagement implements OnInit {

  buses: any[] = [];

  bus = {
    id: 0,
    busNumber: '',
    busName: '',
    capacity: 40,
    status: 'ACTIVE'
  };

  editMode = false;

  constructor(private service: BusService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.service.getAll().subscribe((res: any) => {
      this.buses = res;
    });
  }

  save(): void {

    if (this.editMode) {

      this.service.update(this.bus.id, this.bus).subscribe(() => {

        this.reset();

        this.load();

      });

    } else {

      this.service.add(this.bus).subscribe(() => {

        this.reset();

        this.load();

      });

    }

  }

  edit(bus: any): void {

    this.editMode = true;

    this.bus = { ...bus };

  }

  delete(id: number): void {

    if (confirm("Delete this bus?")) {

      this.service.delete(id).subscribe(() => {

        this.load();

      });

    }

  }

  reset(): void {

    this.editMode = false;

    this.bus = {
      id: 0,
      busNumber: '',
      busName: '',
      capacity: 40,
      status: 'ACTIVE'
    };

  }

}