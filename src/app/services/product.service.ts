import {  EventEmitter, Injectable } from '@angular/core';
import { cart, order, product } from '../data-type';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  cartData = new EventEmitter<product[] | []>();

  private get browserStorage(): Storage | undefined {
    return typeof window === 'undefined' ? undefined : window.localStorage;
  }
  
  constructor(private http: HttpClient) {}

  addProduct(data: product){
    return this.http.post('http://localhost:3000/products', data);
  }
  listProducts(){
    return this.http.get<product[]>('http://localhost:3000/products')
  }

  deleteProduct(id: number){
    return this.http.delete(`http://localhost:3000/products/${id}`)
  }

  getProduct(id: string){
    return this.http.get<product>(`http://localhost:3000/products/${id}`)
  }

  updateProduct(product: product){
    return this.http.put<product>(`http://localhost:3000/products/${product.id}`, product)
  }

  popularProducts(){
    return this.http.get<product[]>("http://localhost:3000/products?_limit=3");
  }

  trendyProducts(){
    return this.http.get<product[]>("http://localhost:3000/products?_limit=8");
  }

  searchProduct(query: string){
    return this.http.get<product[]>(`http://localhost:3000/products?q=${query}`);
  }

  localAddToCart(data: product){
    const storage = this.browserStorage;
    if (!storage) {
      return;
    }

    const localCart = storage.getItem('localCart');
    let cartData: product[] = [];
    if(!localCart){
      storage.setItem('localCart', JSON.stringify([data]));
      this.cartData.emit([data])

    }else{
      cartData = JSON.parse(localCart);
      cartData.push(data)
      storage.setItem('localCart', JSON.stringify(cartData));
      this.cartData.emit(cartData)
    }
  }

  removeItemFromCart(productId: number){
    const storage = this.browserStorage;
    if (!storage) {
      return;
    }

    const cartData = storage.getItem('localCart');
    if(cartData){
      const items: product[] = JSON.parse(cartData);
      const filteredItems = items.filter((item: product) =>
        productId !== item.id
      )
      storage.setItem('localCart', JSON.stringify(filteredItems));
      this.cartData.emit(filteredItems);
    }
  }

  addToCart(dataCart: cart){
    return this.http.post('http://localhost:3000/cart', dataCart);
  }

  getCartList(userId: number){
    return this.http.get<product[]>(`http://localhost:3000/cart?userId=${userId}`,{
      observe: 'response'
    }).subscribe((result)=>{
      if(result && result.body){
        this.cartData.emit(result.body)
      }
    });
  }

  removeToCart(cartId: number){
    return this.http.delete(`http://localhost:3000/cart/${cartId}`);
  }

  currentCart(){
    const storage = this.browserStorage;
    if (!storage) {
      return;
    }

    const userStore = storage.getItem('user');
    const userData = userStore && JSON.parse(userStore);
    if (!userData) {
      return;
    }

    return this.http.get<cart[]>(`http://localhost:3000/cart?userId=${userData.id}`);
  }

  orderNow(data: order){
    return this.http.post(`http://localhost:3000/orders`, data);
  }

  orderList(){
    const storage = this.browserStorage;
    if (!storage) {
      return;
    }

    const userStore = storage.getItem('user');
    const userData = userStore && JSON.parse(userStore);
    if (!userData) {
      return;
    }
    
    return this.http.get<order[]>(`http://localhost:3000/orders?userId=${userData.id}`);
  }

  deleteCartItems(cartId: number){
    return this.http.delete(`http://localhost:3000/cart/${cartId}`).subscribe((result)=>{
      this.cartData.emit([]);
    });
  }
}
