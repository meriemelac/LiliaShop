import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SellerService } from '../services/seller.service';
import { HttpClientModule } from '@angular/common/http';
import { signUp } from '../data-type';

@Component({
  selector: 'app-seller-auth',
  imports: [FormsModule, HttpClientModule],
  templateUrl: './seller-auth.component.html',
  styleUrl: './seller-auth.component.css',
})
export class SellerAuthComponent implements OnInit {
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

}
