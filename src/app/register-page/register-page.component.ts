import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ToolsService } from '../tools.service';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-register-page',
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './register-page.component.html',
  styleUrl: './register-page.component.css'
})
export class RegisterPageComponent {
  constructor(public tools:ToolsService, private router: Router) {
    this.form.addControl('role', new FormControl('user'));
    console.log(this.form);
    
  }



  public form: FormGroup = new FormGroup({
    phoneNumber: new FormControl(),
    password: new FormControl(),
    email: new FormControl(),
    firstName: new FormControl(),
    lastName: new FormControl()
  })

  Register(){
    console.log(this.form.value);
    this.tools.register(this.form.value).subscribe((data:any)=>{
      console.log(data);
      this.tools.enigmaV2 = true
      this.router.navigate(['/'])
    })
  }
}
