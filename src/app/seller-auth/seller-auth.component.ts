import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SellerService } from '../services/seller.service';
import { HttpClientModule } from '@angular/common/http';
import { login, signUp } from '../data-type';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-seller-auth',
  imports: [FormsModule, NgIf, HttpClientModule],
  templateUrl: './seller-auth.component.html',
  styleUrl: './seller-auth.component.css',
})
export class SellerAuthComponent implements OnInit {
  showLogin = false
  authError: String = ''
  constructor(private seller: SellerService) {
  }

  ngOnInit(): void{
    this.seller.reloadSeller();
  }

  signUp(data: signUp): void {
    this.seller.userSignUp(data).subscribe({
      error: (error: unknown) => console.error('Seller sign-up failed', error)
    });
  }

  login(data: login): void {
    this.seller.userLogin(data)
    this.seller.isLoginError.subscribe((isError) => {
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
