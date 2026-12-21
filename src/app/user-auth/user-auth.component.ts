import { Component, NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { signUp } from '../data-type';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-user-auth',
  imports: [FormsModule],
  templateUrl: './user-auth.component.html',
  styleUrl: './user-auth.component.css',
})
export class UserAuthComponent {

  constructor(private user: UserService){}

  ngOnInit(): void{
    this.user.userAuthReload()
  }

  signUp(data: signUp){
    this.user.userSignUp(data)
  }
}
