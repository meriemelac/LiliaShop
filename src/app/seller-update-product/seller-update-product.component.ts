import { HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../services/product.service';
import { product } from '../data-type';

@Component({
  selector: 'app-seller-update-product',
  imports: [FormsModule, HttpClientModule],
  templateUrl: './seller-update-product.component.html',
  styleUrl: './seller-update-product.component.css',
})
export class SellerUpdateProductComponent {
  productData: product = {
    id: 0,
    name: '',
    price: 0,
    category: '',
    color: '',
    image: '',
    description: ''
  };

  constructor(private route: ActivatedRoute, private product: ProductService) {}

  ngOnInit(): void{
    const productId = this.route.snapshot.paramMap.get('id');
    if (productId) {
      this.product.getProduct(productId).subscribe((data) => {
        this.productData = data;
      });
    }
  }

  submit(data: product): void {

  }
}
