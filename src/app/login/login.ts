import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { Userservice } from '../services/userservice';
@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  loginform:FormGroup;
  constructor(private fb: FormBuilder,private userservice:Userservice){
    this.loginform=this.fb.group({
      username:['',[Validators.required,Validators.maxLength(3)]],
      email:['',[Validators.required,Validators.email]],
      password:['',[Validators.required,Validators.minLength(4)]]
    });
  }
  username:string=""
  password:string=""
  login(){
    this.userservice.login(this.username,this.password).subscribe(user=>{
        if (user) {
           this.userservice.setLoggedInUser(user);
            alert('Login successful!');
        }else {
        alert('Invalid credentials');
        }
    })
  }
}
