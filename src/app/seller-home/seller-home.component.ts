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
productList: product[] = [];  
productMessage: undefined | string;

constructor(private product: ProductService) { }

  ngOnInit(): void {
    this.list();
  }

  deleteProduct(id: number){
    this.product.deleteProduct(id).subscribe((result) => {
      if(result){
        this.productMessage = `The product ${id} has been deleted`
        this.list()
      }
    })
    setTimeout(()=>{
      this.productMessage= undefined
    }, 3000)
  }

  list(){
    this.product.listProducts().subscribe((result) => {
      if (result) {
        this.productList = result;
      }
    }
    )
  }

}
