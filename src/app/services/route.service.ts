import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn:'root'
})
export class RouteService{

  api="bus-tracking-backend-production-4bb2.up.railway.app/route";

  constructor(private http:HttpClient){}

  getAll(){
    return this.http.get(this.api);
  }

  get(id:number){
    return this.http.get(this.api+"/"+id);
  }

  add(route:any){
    return this.http.post(this.api,route);
  }

  update(id:number,route:any){
    return this.http.put(this.api+"/"+id,route);
  }

  delete(id:number){
    return this.http.delete(this.api+"/"+id);
  }

}