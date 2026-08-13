import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductsService {
  private readonly http = inject(HttpClient);
  private readonly productsUrl = 'http://localhost:3000/api/products';

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.productsUrl);
  }

  searchProducts(query: string): Observable<Product[]> {
    const searchUrl = `${this.productsUrl}/search`;
    const params = query ? new HttpParams().set('q', query) : new HttpParams();
    return this.http.get<Product[]>(searchUrl, { params });
  }

  createProduct(product: Omit<Product, 'id'>): Observable<Product> {
    return this.http.post<Product>(this.productsUrl, product);
  }
}
