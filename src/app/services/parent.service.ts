import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ParentService {

  api = "https://bus-tracking-backend-production-4bb2.up.railway.app/parent";

  constructor(private http: HttpClient) {}

  getAll() {
    return this.http.get(this.api);
  }

  get(id:number) {
    return this.http.get(this.api + "/" + id);
  }

  add(parent:any) {
    return this.http.post(this.api, parent);
  }

  update(id:number, parent:any) {
    return this.http.put(this.api + "/" + id, parent);
  }

  delete(id:number) {
    return this.http.delete(this.api + "/" + id);
  }

}