import { Component, inject, signal, OnInit } from '@angular/core';
import { Product } from '../product';
import { ProductsService } from '../products.service';
import { ProductCard } from '../product-card/product-card';
import { MatIcon } from '@angular/material/icon';

@Component({
  imports: [ProductCard, MatIcon],
  selector: 'app-products-grid',
  styleUrl: './products-grid.scss',
  templateUrl: './products-grid.html',
})
export class ProductsGrid implements OnInit {
  private readonly productsService = inject(ProductsService);

  products = signal<Product[]>([]);

  ngOnInit(): void {
    this.productsService.getProducts('en-US').subscribe({
      next: (products) => {
        this.products.set(products);
      },
      error: (error) => {
        console.error('Failed to fetch products:', error);
      },
    });
  }
}
