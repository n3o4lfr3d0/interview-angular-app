import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Observable, catchError, map, of, startWith, debounceTime, distinctUntilChanged, switchMap } from 'rxjs';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

import { Product } from '../../models/product.model';
import { ProductsService } from '../../services/products.service';

type ProductsViewState =
  | { status: 'loading' }
  | { status: 'success'; products: Product[] }
  | { status: 'error'; message: string };

@Component({
  selector: 'app-products-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './products-list.html',
  styleUrls: ['./products-list.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductsList {
  private readonly productsService = inject(ProductsService);

  readonly searchControl = new FormControl<string>('', { nonNullable: true });

  readonly productsState$: Observable<ProductsViewState> =
    this.searchControl.valueChanges.pipe(
      startWith(''),
      map((q) => q.trim()),
      debounceTime(300),
      distinctUntilChanged(),
      switchMap((q) =>
        this.productsService.searchProducts(q).pipe(
          map(
            (products): ProductsViewState => ({
              status: 'success',
              products,
            }),
          ),
          catchError(() =>
            of<ProductsViewState>({
              status: 'error',
              message: 'Could not load products. Please try again later.',
            }),
          ),
          startWith<ProductsViewState>({ status: 'loading' }),
        ),
      ),
    );
}
