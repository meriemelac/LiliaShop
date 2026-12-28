
import { Component } from '@angular/core';
import { NgFor, NgIf, NgSwitch, NgSwitchCase, TitleCasePipe } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { ProductService } from '../services/product.service';
import { product } from '../data-type';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, NgIf, NgSwitch, NgSwitchCase, TitleCasePipe, NgFor],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  menuType: string = 'default';
  sellerName: string = "";
  userName: string = "";
  searchResult: undefined | product[]
  cartItems = 0

  private get browserStorage(): Storage | undefined {
    return typeof window === 'undefined' ? undefined : window.localStorage;
  }

  constructor(
    private route: Router,
    private product: ProductService
  ) {
    this.route.events.subscribe((val: any) => {

      if (val.url) {
        console.warn(val.url);

        const storage = this.browserStorage;
        if (storage) {

          if (storage.getItem('seller') && val.url.includes('seller')) {
            let sellerStore = storage.getItem('seller');
            let sellerData = sellerStore && JSON.parse(sellerStore)[0];
            this.sellerName = sellerData.name;
            this.menuType = 'seller';
          }
          else if (storage.getItem('user')) {
            let userStore = storage.getItem('user');
            let userData = userStore && JSON.parse(userStore);
            this.userName = userData.name;
            this.menuType = 'user'
            this.product.getCartList(userData.id)
          } else {
            this.menuType = 'default';
          }
        }
      }
    });
    const storage = this.browserStorage;
    if (storage) {
      const cartData = storage.getItem('localCart');
      if (cartData) {
        this.cartItems = JSON.parse(cartData).length;
      }
    }
    this.product.cartData.subscribe((items)=>{
      this.cartItems = items.length
    })
  }

  logout() {
    this.browserStorage?.removeItem('seller')
    this.route.navigate(['/'])
  }

  userLogout() {
    this.browserStorage?.removeItem('user')
    this.route.navigate(['/user-auth'])
    this.product.cartData.emit([])
  }

  searchProduct(query: KeyboardEvent) {
    if (query) {
      const element = query.target as HTMLInputElement;
      this.product.searchProduct(element.value).subscribe((result) => {
        this.searchResult = result
      })
    }
  }

  hideSearch() {
    this.searchResult = undefined
  }

  redirectToDetails(id: number) {
    this.route.navigate(['/product-details/' + id])
  }

  submitSearch(val: string) {
    this.route.navigate([`search/${val}`])
  }
}
