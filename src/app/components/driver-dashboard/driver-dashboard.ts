import { Component } from '@angular/core';
import { LocationService } from '../../services/location.service';

@Component({
  selector: 'app-driver-dashboard',
  standalone: true,
  templateUrl: './driver-dashboard.html',
  styleUrls: ['./driver-dashboard.css']
})
export class DriverDashboard {

  busId = 1;

  watchId:any;

  constructor(
    private locationService:LocationService
  ){}

  startTrip(){

    if(!navigator.geolocation){

      alert("GPS not supported");

      return;

    }

    this.watchId=navigator.geolocation.watchPosition(

      (position)=>{

        const location={

          busId:this.busId,

          latitude:position.coords.latitude,

          longitude:position.coords.longitude,

          speed:position.coords.speed ?? 0,

          heading:position.coords.heading ?? 0

        };

        this.locationService.updateLocation(location).subscribe({

  next: (res) => {
    console.log("Location sent successfully", res);
  },

 error: (err) => {
  console.log("Location Error:", err);

  alert(
    "Status: " + err.status +
    "\nError: " + JSON.stringify(err.error)
  );
}

});

      },

      (err)=>{

        console.log(err);

      },

      {

        enableHighAccuracy:true,

        timeout:10000,

        maximumAge:0

      }

    );

  }

  stopTrip(){

    navigator.geolocation.clearWatch(this.watchId);

    alert("Trip Ended");

  }

}