import { Component, AfterViewInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import * as L from 'leaflet';

import { LocationService } from '../../services/location.service';
import { WebSocketService } from '../../services/websocket.service';
import { BusStatus } from '../../models/bus-status';

@Component({
  selector: 'app-bus-map',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './bus-map.html',
  styleUrls: ['./bus-map.css']
})
export class BusMap implements AfterViewInit, OnDestroy {

  private map!: L.Map;
  private busMarker!: L.Marker;
  private schoolMarker!: L.Marker;

  status: BusStatus = {
    busNumber: 'PB10AB1234',
    driverName: 'Rahul Kumar',
    speed: 0,
    eta: '5 Minutes',
    status: 'Running',
    latitude: 20.333619,
    longitude: 85.806452
  };

  constructor(
    private locationService: LocationService,
    private websocketService: WebSocketService
  ) {}

  ngAfterViewInit(): void {

    this.initializeMap();

    this.loadLatestLocation();

    this.startLiveTracking();

  }

  initializeMap(): void {

    this.map = L.map('map').setView([20.333619, 85.806452], 16);

    L.tileLayer(
      'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      {
        attribution: '© OpenStreetMap Contributors'
      }
    ).addTo(this.map);

    const busIcon = L.icon({
      iconUrl: 'assets/bus.png',
      iconRetinaUrl: 'assets/bus.png',
      iconSize: [45, 45],
      iconAnchor: [22, 45],
      popupAnchor: [0, -40]
    });

    const schoolIcon = L.icon({
      iconUrl: 'assets/school.png',
      iconRetinaUrl: 'assets/school.png',
      iconSize: [40, 40],
      iconAnchor: [20, 40]
    });

    this.busMarker = L.marker(
      [20.333619, 85.806452],
      {
        icon: busIcon
      }
    ).addTo(this.map);

    this.busMarker.bindPopup(`
      <b>School Bus</b><br>
      Bus Number: ${this.status.busNumber}<br>
      Driver: ${this.status.driverName}
    `);

    this.schoolMarker = L.marker(
      [20.340000, 85.810000],
      {
        icon: schoolIcon
      }
    ).addTo(this.map);

    this.schoolMarker.bindPopup("<b>ABC School</b>");

    setTimeout(() => {
      this.map.invalidateSize();
    }, 300);

  }

  loadLatestLocation(): void {

    this.locationService.latest(1).subscribe({

      next: (data: any) => {

        console.log("Latest Location:", data);

        this.updateBusLocation(
          data.latitude,
          data.longitude,
          data.speed
        );

      },

      error: (err) => {

        console.error(err);

      }

    });

  }

  startLiveTracking(): void {

    this.websocketService.connect(1, (message: any) => {

      console.log("Live Location:", message);

      this.updateBusLocation(
        message.latitude,
        message.longitude,
        message.speed
      );

    });

  }

  updateBusLocation(
    latitude: number,
    longitude: number,
    speed: number
  ): void {

    this.status.latitude = latitude;
    this.status.longitude = longitude;
    this.status.speed = speed;

    this.busMarker.setLatLng([latitude, longitude]);

    this.busMarker.setPopupContent(`
      <b>School Bus</b><br>
      Bus Number: ${this.status.busNumber}<br>
      Driver: ${this.status.driverName}<br>
      Speed: ${speed} km/h
    `);

    this.map.setView([latitude, longitude], 16);

  }

  ngOnDestroy(): void {

    this.websocketService.disconnect();

    if (this.map) {
      this.map.remove();
    }

  }

}