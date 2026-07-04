import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class BusService {

  private api = 'https://bus-tracking-backend-production-4bb2.up.railway.app/bus';

  constructor(private http: HttpClient) {}

  getAll() {
    return this.http.get(this.api);
  }

  get(id: number) {
    return this.http.get(`${this.api}/${id}`);
  }

  add(bus: any) {
    return this.http.post(this.api, bus);
  }

  update(id: number, bus: any) {
    return this.http.put(`${this.api}/${id}`, bus);
  }

  delete(id: number) {
    return this.http.delete(`${this.api}/${id}`);
  }

}