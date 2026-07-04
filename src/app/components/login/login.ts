import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {

  email = '';

  password = '';

  loading = false;

  error = '';

  constructor(

    private auth: AuthService,

    private router: Router

  ) { }

  login() {

    this.loading = true;

    this.error = '';

    this.auth.login({

      email: this.email,

      password: this.password

    }).subscribe({

      next: (res: any) => {

        localStorage.setItem("token", res.token);

        localStorage.setItem("role", res.role);

        localStorage.setItem("name", res.fullName || "");

        if (res.role == "ADMIN") {

          this.router.navigate(['/admin']);

        }

        else if (res.role == "DRIVER") {

          this.router.navigate(['/driver']);

        }

        else {

          this.router.navigate(['/parent']);

        }

      },

      error: () => {

        this.loading = false;

        this.error = "Invalid Email or Password";

      }

    });

  }

}