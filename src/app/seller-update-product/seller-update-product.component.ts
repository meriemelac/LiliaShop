import { HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../services/product.service';
import { product } from '../data-type';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-seller-update-product',
  imports: [FormsModule, HttpClientModule, NgIf],
  templateUrl: './seller-update-product.component.html',
  styleUrl: './seller-update-product.component.css',
})
export class SellerUpdateProductComponent {
  productData: undefined | product;
  productMessageUpdate: undefined | string;

  constructor(private route: ActivatedRoute, private product: ProductService) {}

  ngOnInit(): void{
    const productId = this.route.snapshot.paramMap.get('id');
    if (productId) {
      this.product.getProduct(productId).subscribe((data) => {
        this.productData = data;
      });
    }
  }

  submit(data: product) {
  if (this.productData) {
    data.id = this.productData.id;
  }

  this.product.updateProduct(data).subscribe((result) => {
    if (result) {
      this.productMessageUpdate = 'Product has been updated';

      setTimeout(() => {
        this.productMessageUpdate = undefined;
      }, 3000);
    }
  });
}
}
