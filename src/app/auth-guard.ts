import { isPlatformBrowser } from '@angular/common';
import { inject, PLATFORM_ID } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { map } from 'rxjs';
import { SellerService } from './services/seller.service';

export const authGuard: CanActivateFn = () => {
  const sellerService = inject(SellerService);
  const router = inject(Router);
  if (!isPlatformBrowser(inject(PLATFORM_ID))) {
    return router.createUrlTree(['/seller-auth']);
  }

  if (localStorage.getItem('seller')) {
    sellerService.isSellerLoggedIn.next(true);
    return true;
  }

  return sellerService.isSellerLoggedIn.pipe(
    map((isLoggedIn) => isLoggedIn || router.createUrlTree(['/seller-auth']))
  );
};
