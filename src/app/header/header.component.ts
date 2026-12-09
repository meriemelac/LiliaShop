
import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser, NgIf, NgSwitch, NgSwitchCase, TitleCasePipe } from '@angular/common';
import { RouterLink, Router } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, NgIf, NgSwitch, NgSwitchCase, TitleCasePipe],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  menuType: string = 'default';
  sellerName: string = "";


  constructor(
    private route: Router,
    @Inject(PLATFORM_ID) private platformId: Object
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
          } else {
            this.menuType = 'default';
          }          
        }
      }
    });
  }

  logout(){
    localStorage.removeItem('seller')
    this.route.navigate(['/'])
  }

}
