import { Component, signal } from '@angular/core';
import { ProductCard } from '../product-card/product-card';
import { Product } from '../product';

@Component({
  imports: [ProductCard],
  selector: 'app-products-grid',
  styleUrl: './products-grid.scss',
  templateUrl: './products-grid.html',
})
export class ProductsGrid {
  protected readonly product = signal<Product[]>([
    {
      id: 1,
      name: 'Wireless Headphones',
      description: 'Comfortable over-ear headphones with clear, balanced sound.',
      price: 89.99,
      originalPrice: 119.99,
    },
    {
      id: 2,
      name: 'Ceramic Coffee Mug',
      description: 'A durable ceramic mug for your favorite hot drinks.',
      price: 16.5,
    },
    {
      id: 3,
      name: 'Desk Lamp',
      description: 'An adjustable LED lamp for focused work and reading.',
      price: 42,
    },
    {
      id: 4,
      name: 'Canvas Backpack',
      description: 'A lightweight everyday backpack with a roomy main pocket.',
      price: 54.95,
    },
    {
      id: 5,
      name: 'Insulated Water Bottle',
      description: 'A reusable stainless-steel bottle that keeps drinks cold.',
      price: 28,
    },
    {
      id: 6,
      name: 'Notebook Set',
      description: 'Three ruled notebooks for notes, plans, and ideas.',
      price: 12.99,
    },
    {
      id: 7,
      name: 'Bluetooth Speaker',
      description: 'A compact portable speaker with rich sound.',
      price: 64.99,
      originalPrice: 79.99,
    },
    {
      id: 8,
      name: 'Woven Throw Blanket',
      description: 'A soft woven blanket for a cozy evening at home.',
      price: 39.5,
    },
  ]);
}
