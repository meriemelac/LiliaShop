import { Component } from '@angular/core';
import { ProductService } from '../services/product.service';
import { product } from '../data-type';
import { NgFor } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faTrashCan, faEdit } from '@fortawesome/free-solid-svg-icons';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-seller-home',
  imports: [NgFor, FontAwesomeModule, RouterLink],
  templateUrl: './seller-home.component.html',
  styleUrl: './seller-home.component.css',
})
export class SellerHomeComponent {
productList: product[] = [];  
productMessage: undefined | string;
iconDelete = faTrashCan
iconUpdate = faEdit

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
