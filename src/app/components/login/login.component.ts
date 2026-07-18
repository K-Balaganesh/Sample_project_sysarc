import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { jwtDecode } from 'jwt-decode'; 
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  username: string = '';
  password: string = '';

  constructor(private router: Router,private authService: AuthService) {}

  Login() {
    if (this.username === 'admin' && this.password === 'admin') {
      localStorage.setItem('role', 'admin');
      this.router.navigate(['/admin']);
    } else if (this.username === 'user' && this.password === 'user') {
      localStorage.setItem('role', 'user');
      this.router.navigate(['/user']);
    } else {
      alert('Invalid Credentials');
    }
  }

  onLogin() {
    this.authService.login({ username: this.username, password: this.password })
      .subscribe({
        next: (response) => {
          console.log('Login successful', response);
          this.authService.saveToken(response.token); // ✅ Store JWT token

          // ✅ Decode JWT Token
          const decodedToken: any = jwtDecode(response.token);
          console.log('Decoded Token:', decodedToken);

          // ✅ Extract user role correctly
          let userRole = 'user'; // Default role
          if (decodedToken.role) {
            userRole = decodedToken.role;
          } else if (decodedToken.roles && decodedToken.roles.length > 0) {
            userRole = decodedToken.roles[0]; // Extract first role if it's an array
          }

          localStorage.setItem('role', userRole);

          // ✅ Redirect based on role
          if (userRole === 'admin') {
            this.router.navigate(['/admin']);
          } else {
            this.router.navigate(['/user']);
          }
        },
        error: (error) => {
          console.error('Login failed', error);
          alert('Invalid username or password');
        }
      });
  }
}
