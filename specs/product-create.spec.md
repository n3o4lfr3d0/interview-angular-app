# Feature Specification: Create Product

## Objective

Allow users to create a product from the Angular application using a Reactive Form and the existing NestJS API.

## Backend contract

POST http://localhost:3000/api/products

Request:

{
  "name": "Monitor",
  "price": 1200,
  "stock": 5
}

## Functional requirements

The user must be able to enter:

- name
- price
- stock

The Create button must submit the form.

After a successful creation, navigate to:

/products

## Validation

name:
- required
- minimum length: 3

price:
- required
- must be greater than 0

stock:
- required
- must be 0 or greater

Validation messages must only appear when appropriate.

Invalid forms must not be submitted.

## Angular requirements

Use:

- Reactive Forms
- FormBuilder
- Validators
- strongly typed forms
- inject()
- HttpClient
- RxJS
- standalone components
- OnPush change detection

Do not use template-driven forms.

Do not use manual DOM manipulation.

Do not use any.

Do not use manual subscribe() for template rendering.

## Architecture

ProductsCreate
      |
      v
ProductsService
      |
      v
HttpClient
      |
      v
NestJS

ProductsService must expose:

createProduct(product): Observable<Product>

The component must not know the backend URL.

## Routing

Add:

/products/new

using loadComponent.

Do not eagerly import ProductsCreate into App.

## Acceptance criteria

- /products/new loads lazily.
- Reactive Form is strongly typed.
- Name validation works.
- Price validation works.
- Stock validation works.
- Invalid form cannot be submitted.
- POST is executed through ProductsService.
- Successful creation returns to /products.
- No backend URL exists in the component.
- ng build succeeds.
