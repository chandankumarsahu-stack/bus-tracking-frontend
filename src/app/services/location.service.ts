import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Location } from '../models/location.model';

@Injectable({
  providedIn: 'root'
})
export class LocationService {

  private api = 'https://bus-tracking-backend-production-4bb2.up.railway.app/location';

  constructor(private http: HttpClient) {}

  updateLocation(location: Location) {
    return this.http.post(this.api + '/update', location);
  }

  latest(busId: number) {
    return this.http.get<Location>(this.api + '/' + busId);
  }

  getAllLocations() {
    return this.http.get<any[]>(this.api + '/all');
  }
}