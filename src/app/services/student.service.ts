import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private api='bus-tracking-backend-production-4bb2.up.railway.app/student';

  constructor(private http:HttpClient){}

  getAll(){
    return this.http.get(this.api);
  }

  add(student:any){
    return this.http.post(this.api,student);
  }

  update(id:number,student:any){
    return this.http.put(`${this.api}/${id}`,student);
  }

  delete(id:number){
    return this.http.delete(`${this.api}/${id}`);
  }

}