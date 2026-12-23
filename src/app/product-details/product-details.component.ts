import { Component } from '@angular/core';
import { ProductService } from '../services/product.service';
import { ActivatedRoute } from '@angular/router';
import { product } from '../data-type';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-product-details',
  imports: [NgIf],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css',
})
export class ProductDetailsComponent {

  productDetails: undefined | product;
  productQuantity: number=1;

  constructor(private activeRoute: ActivatedRoute, private product: ProductService){}

  ngOnInit(): void{
    let id = this.activeRoute.snapshot.paramMap.get('id');
    id && this.product.getProduct(id).subscribe((result)=>{
      this.productDetails = result
    })
  }

  handleQuantity(val: string){
    if(this.productQuantity<20 && val=='plus'){
      this.productQuantity += 1
    }
    else if(this.productQuantity>1 && val=='min'){
      this.productQuantity -= 1
    }
  }

  addToCart(){
    if(this.productDetails){
      this.productDetails.quantity = this.productQuantity
      if(localStorage.getItem('user')){
        this.product.localAddToCart(this.productDetails)
      }
    }
  }
}
