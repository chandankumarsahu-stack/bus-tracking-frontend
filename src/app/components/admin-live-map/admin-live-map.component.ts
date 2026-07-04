import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import * as L from 'leaflet';

import { LocationService } from '../../services/location.service';
import { WebSocketService } from '../../services/websocket.service';

@Component({
  selector: 'app-admin-live-map',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-live-map.component.html',
  styleUrls: ['./admin-live-map.component.css']
})
export class AdminLiveMapComponent implements AfterViewInit {

  private map!: L.Map;

  private markers: { [key:number]: L.Marker } = {};

  constructor(
    private locationService: LocationService,
    private websocket: WebSocketService
  ){}

  ngAfterViewInit(): void {

    this.initializeMap();

    this.loadAllBuses();

  }

  initializeMap(){

    this.map=L.map('map').setView([20.2961,85.8245],13);

    L.tileLayer(
      'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      {
        attribution:'© OpenStreetMap'
      }
    ).addTo(this.map);

  }

  loadAllBuses(){

    this.locationService.getAllLocations().subscribe((locations:any[])=>{

      locations.forEach(location=>{

        this.addOrUpdateMarker(location);

      });

    });

  }

  addOrUpdateMarker(location:any){

    if(this.markers[location.busId]){

      this.markers[location.busId]
      .setLatLng([location.latitude,location.longitude]);

    }else{

      const busIcon = L.icon({
  iconUrl: 'assets/bus.png',
  iconSize: [40,40]
});

const marker = L.marker(
    [location.latitude, location.longitude],
    { icon: busIcon }
).addTo(this.map);

      marker.bindPopup(
        `
        <b>Bus ${location.busId}</b><br>
        Speed : ${location.speed} km/h
        `
      );

      this.markers[location.busId]=marker;

    }

  }

}