import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Product } from './product';

@Injectable({
  providedIn: 'root',
})
export class ProductsService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:5020/api/Product';

  getProducts(Product?: string): Observable<Product[]> {
    let params = new HttpParams();
    if (Product) {
      params = params.set('Product', Product);
    }
    return this.http.get<Product[]>(this.apiUrl, { params });
  }
}
