import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SellerService } from '../services/seller.service';
import { HttpClientModule } from '@angular/common/http';
import { signUp } from '../data-type';
import { Router } from '@angular/router'

@Component({
  selector: 'app-seller-auth',
  imports: [FormsModule, HttpClientModule],
  templateUrl: './seller-auth.component.html',
  styleUrl: './seller-auth.component.css',
})
export class SellerAuthComponent {
  constructor(private seller: SellerService, private router: Router) {

  }

  signUp(data: signUp): void {
    console.warn(data)
    this.seller.userSignUp(data).subscribe((result) => {
      console.warn(result)
      if (result) {
        this.router.navigate(['seller-home'])
      }
    })
  }

}
