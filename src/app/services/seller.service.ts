import { isPlatformBrowser } from '@angular/common';
import { inject, Injectable, PLATFORM_ID } from '@angular/core';
import { HttpClient } from '@angular/common/http'
import { signUp } from '../data-type';
import { BehaviorSubject, tap } from 'rxjs';
import { Router } from '@angular/router'

@Injectable({
  providedIn: 'root',
})
export class SellerService {
  isSellerLoggedIn= new BehaviorSubject<boolean>(false);
  private readonly platformId = inject(PLATFORM_ID);

  constructor(private http: HttpClient, private router: Router) {}

  userSignUp(data: signUp){
    return this.http.post('http://localhost:3000/seller', data,
      {observe: 'response'}).pipe(tap((result) => {
        if(result){
          this.isSellerLoggedIn.next(true)
          if (isPlatformBrowser(this.platformId)) {
            localStorage.setItem('seller', JSON.stringify(result.body));
            this.router.navigate(['/seller-home']);
          }
        }
      }))
  }
  
  reloadSeller(): void {
    if (isPlatformBrowser(this.platformId) && localStorage.getItem('seller')) {
      this.isSellerLoggedIn.next(true)
      this.router.navigate(['/seller-home']);
    }
  }

}