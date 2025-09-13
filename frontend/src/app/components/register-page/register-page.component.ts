import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login-page',
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.css']
})
export class LoginPageComponent implements OnInit {
  form: any = {
    username: null,
    password: null
  };

  constructor(
    private http: HttpClient,
    private router: Router
  ) { }

  ngOnInit(): void { }

  onSubmit(): void {
    const { username, password } = this.form;

    console.log(this.form);

    this.http.post<LoginPostData>(
      "https://localhost:7161/api/Login/login",
      { username, password }
    ).subscribe(data => {
      localStorage.setItem("token", data.id_token);
      localStorage.setItem("user", JSON.stringify(data.id));

      this.router.navigate(['/login']); 
    });
  }
}

export interface LoginPostData {
  id_token: string;
  id: number;
}
