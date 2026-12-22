import { Component, NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { login, signUp } from '../data-type';
import { UserService } from '../services/user.service';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-user-auth',
  imports: [FormsModule, NgIf],
  templateUrl: './user-auth.component.html',
  styleUrl: './user-auth.component.css',
})
export class UserAuthComponent {
  showLogin: boolean = true
  authError: String = ''

  constructor(private user: UserService){}

  ngOnInit(): void{
    this.user.userAuthReload()
  }

  signUp(data: signUp){
    this.user.userSignUp(data)
  }

  login(data: login){
    this.user.userLogin(data)
    this.user.invalidUserAuth.subscribe((isError) => {
      if(isError){
        this.authError = "Email or password is not correct"
      }
    })
  }

  openLogin(){
    this.showLogin = true
  }

  openSignUp(){
    this.showLogin = false
  }

}
