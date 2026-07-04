import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class DriverService {

  private api = 'https://bus-tracking-backend-production-4bb2.up.railway.app/driver-management';

  constructor(private http: HttpClient) {}

  getAll() {
    return this.http.get(this.api);
  }

  add(driver: any) {
    return this.http.post(this.api, driver);
  }

  update(id: number, driver: any) {
    return this.http.put(`${this.api}/${id}`, driver);
  }

  delete(id: number) {
    return this.http.delete(`${this.api}/${id}`);
  }

}