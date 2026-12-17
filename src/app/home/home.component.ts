import { Component } from '@angular/core';
import { NgbCarousel, NgbSlide } from '@ng-bootstrap/ng-bootstrap/carousel';
import { ProductService } from '../services/product.service';
import { product } from '../data-type';
import { NgFor } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [NgbCarousel, NgbSlide, NgFor, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  popularProducts: undefined | product[];
  trendyProducts: undefined | product[];
  constructor(private product: ProductService){}

  ngOnInit(): void {
    this.product.popularProducts().subscribe((data)=>{
      this.popularProducts = data;
    })
    this.product.trendyProducts().subscribe((data)=>{
      this.trendyProducts = data;
    })
  }
}
