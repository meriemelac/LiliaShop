
import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser, NgFor, NgIf, NgSwitch, NgSwitchCase, TitleCasePipe } from '@angular/common';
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

  constructor(
    private route: Router,
    @Inject(PLATFORM_ID) private platformId: Object,
    private product: ProductService
  ) {
    this.route.events.subscribe((val: any) => {

      if (val.url) {
        console.warn(val.url);

        if (isPlatformBrowser(this.platformId)) {

          if (localStorage.getItem('seller') && val.url.includes('seller')) {
            let sellerStore = localStorage.getItem('seller');
            let sellerData = sellerStore && JSON.parse(sellerStore)[0];
            this.sellerName = sellerData.name;
            this.menuType = 'seller';
          }
          else if (localStorage.getItem('user')) {
            let userStore = localStorage.getItem('user');
            let userData = userStore && JSON.parse(userStore);
            this.userName = userData.name;
            this.menuType = 'user'
          } else {
            this.menuType = 'default';
          }
        }
      }
    });
    // let cartData = localStorage.getItem('localCart')
    // if(cartData){
    //   this.cartItems = JSON.parse(cartData).length
    // }
    // this.product.cartData.subscribe((items)=>{
    //   this.cartItems = items.length
    // })
  }

  logout() {
    localStorage.removeItem('seller')
    this.route.navigate(['/'])
  }

  userLogout() {
    localStorage.removeItem('user')
    this.route.navigate(['/user-auth'])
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
