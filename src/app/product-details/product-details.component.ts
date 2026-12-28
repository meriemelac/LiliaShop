import { Component } from '@angular/core';
import { ProductService } from '../services/product.service';
import { ActivatedRoute } from '@angular/router';
import { cart, product } from '../data-type';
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
  removeCart = false;
  cartData: product | undefined

  private get browserStorage(): Storage | undefined {
    return typeof window === 'undefined' ? undefined : window.localStorage;
  }

  constructor(private activeRoute: ActivatedRoute, private product: ProductService){}

  ngOnInit(): void{
    let id = this.activeRoute.snapshot.paramMap.get('id');
    id && this.product.getProduct(id).subscribe((result)=>{
      this.productDetails = result
      const cartData = this.browserStorage?.getItem('localCart');
      if (cartData) {
        const items: product[] = JSON.parse(cartData);
        this.removeCart = items.some((item) => item.id === result.id);
      }

      const user = this.browserStorage?.getItem('user');
      if(user){
        let userId = user && JSON.parse(user).id;
        this.product.getCartList(userId)

        this.product.cartData.subscribe((result)=>{
          let item = result.filter((item: product)=>{
            id?.toString() === item.productId?.toString()
          })
          if(item.length){
            this.cartData = item[0]
            this.removeCart = true
          }
        })
      }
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
      const user = this.browserStorage?.getItem('user');
      if(user){
        const userId = JSON.parse(user).id;
        let cartData: cart = {
            ...this.productDetails,
            productId: this.productDetails.id,
            userId,
        }
        delete cartData.id
        this.product.addToCart(cartData).subscribe((result)=>{
          if(result){
            this.product.getCartList(userId)
            this.removeCart = true
          }
        })
      }else{
        this.product.localAddToCart(this.productDetails);
        this.removeCart = true;
      }
    }
  }

  removeFromCart(productId: number){
    if(!this.browserStorage?.getItem('user')){
      this.product.removeItemFromCart(productId)
      this.removeCart = false;
    }
    else{
      this.cartData && this.product.removeToCart(this.cartData.id).subscribe((result)=>{
        const user = this.browserStorage?.getItem('user');
        if(user){
          const userId = JSON.parse(user).id;
          this.product.getCartList(userId)
        }
      })
    }
    this.removeCart = false;
  }
}
