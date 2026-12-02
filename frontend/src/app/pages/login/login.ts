import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class LoginComponent {

  email = '';
  password = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  login() {

    this.authService
      .login({
        email: this.email,
        password: this.password
      })
      .subscribe({

        next: (res: any) => {

          localStorage.setItem(
            'token',
            res.token
          );

          localStorage.setItem(
            'role',
            res.user.role
          );

          if (
            res.user.role === 'ADMIN'
          ) {

            this.router.navigate([
              '/admin'
            ]);

          }

          else if (
            res.user.role === 'TEACHER'
          ) {

            this.router.navigate([
              '/teacher'
            ]);

          }

          else if (
            res.user.role === 'STUDENT'
          ) {

            this.router.navigate([
              '/student'
            ]);

          }

        },

        error: (err) => {

          console.log(err);

          alert(
            'Invalid email or password'
          );

        }

      });

  }

}
