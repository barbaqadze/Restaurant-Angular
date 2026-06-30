import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ToolsService } from '../tools.service';

@Component({
  selector: 'app-login-page',
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.css'
})
export class LoginPageComponent {
  constructor(public xelsawyo:ToolsService, private router: Router) {
    this.form.addControl('role', new FormControl('user'))
  }


  public form: FormGroup = new FormGroup({
    phoneNumber: new FormControl(),
    password: new FormControl(),
    })

  logIn() {
    console.log(this.form.value);
    this.xelsawyo.login(this.form.value).subscribe({
      next: (data:any)=>{
        console.log(data);
        this.xelsawyo.enigmaV2 = true
        this.router.navigate(['/'])
        this.xelsawyo.enigmaV3 = data.firstname + '' + data.lastname
        console.log(data.firstName);
      }
    })
  }    
}
