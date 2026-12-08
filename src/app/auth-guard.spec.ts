import { UrlTree } from '@angular/router';
import { TestBed } from '@angular/core/testing';
import {
  ActivatedRouteSnapshot,
  CanActivateFn,
  provideRouter,
  Router,
  RouterStateSnapshot
} from '@angular/router';
import { BehaviorSubject, firstValueFrom, Observable } from 'rxjs';

import { authGuard } from './auth-guard';
import { SellerService } from './services/seller.service';

describe('authGuard', () => {
  const isSellerLoggedIn = new BehaviorSubject(false);
  const executeGuard: CanActivateFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => authGuard(...guardParameters));

  beforeEach(() => {
    isSellerLoggedIn.next(false);
    TestBed.configureTestingModule({
      providers: [
        { provide: SellerService, useValue: { isSellerLoggedIn } },
        provideRouter([])
      ]
    });
  });

  it('allows a logged-in seller', async () => {
    isSellerLoggedIn.next(true);

    await expectAsync(
      firstValueFrom(
        executeGuard(
          {} as ActivatedRouteSnapshot,
          { url: '/seller-home' } as RouterStateSnapshot
        ) as Observable<boolean | UrlTree>
      )
    ).toBeResolvedTo(true);
  });

  it('redirects a logged-out seller to seller auth', async () => {
    const result = await firstValueFrom(
      executeGuard(
        {} as ActivatedRouteSnapshot,
        { url: '/seller-home' } as RouterStateSnapshot
      ) as Observable<boolean | UrlTree>
    );

    expect(result instanceof UrlTree).toBeTrue();
    expect(TestBed.inject(Router).serializeUrl(result as UrlTree)).toBe('/seller-auth');
  });
});
