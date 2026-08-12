import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
} from '@angular/core';
import {
  FormBuilder,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';

import { Product } from '../../models/product.model';
import { ProductsService } from '../../services/products.service';

@Component({
  selector: 'app-products-create',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './products-create.html',
  styleUrls: ['./products-create.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductsCreate {
  private readonly router = inject(Router);
  private readonly productsService = inject(ProductsService);
  private readonly fb = inject(FormBuilder).nonNullable;

  readonly productForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    price: [0, [Validators.required, Validators.min(0.01)]],
    stock: [0, [Validators.required, Validators.min(0)]],
  });

  submitErrorMessage = '';

  submit(): void {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }

    const product: Omit<Product, 'id'> = this.productForm.getRawValue();

    this.productsService.createProduct(product).subscribe({
      next: () => {
          void this.router.navigate(['/products']);
        },
      error: () => {
        this.submitErrorMessage =
          'Unable to create product. Please try again.';
      },
    });
  }
}
