import { Component } from '@angular/core';
import { ProductService } from '../services/product.service';
import { product } from '../data-type';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-seller-home',
  imports: [NgFor],
  templateUrl: './seller-home.component.html',
  styleUrl: './seller-home.component.css',
})
export class SellerHomeComponent {
  productList: undefined | product[]
  constructor(private product: ProductService) { }

  ngOnInit(): void {
    this.product.listProducts().subscribe((result) => {
      if (result) {
        this.productList = result;
      }
    }
    )
  }

}
