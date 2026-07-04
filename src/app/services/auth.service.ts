import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn:'root'
})
export class AuthService {

    api = "https://bus-tracking-backend-production-4bb2.up.railway.app/auth";

    constructor(private http: HttpClient) {}

    login(data:any) {
        return this.http.post(this.api + "/login", data);
    }

    register(data:any) {
        return this.http.post(this.api + "/register", data);
    }

    getProfile() {
        return this.http.get(this.api + "/profile");
    }
}