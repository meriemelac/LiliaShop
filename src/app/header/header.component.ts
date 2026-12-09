
import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser, NgIf, NgSwitch, NgSwitchCase } from '@angular/common';
import { RouterLink, Router } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, NgIf, NgSwitch, NgSwitchCase],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  menuType: String = 'default'

  constructor(
    private route: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.route.events.subscribe((val: any) => {

      if (val.url) {
        console.warn(val.url);

        if (isPlatformBrowser(this.platformId)) {

          if (localStorage.getItem('seller') && val.url.includes('seller')) {
            console.warn("this is seller area");
            this.menuType = 'seller'
          } else {
            this.menuType = 'default'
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
