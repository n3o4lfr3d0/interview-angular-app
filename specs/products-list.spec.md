# Feature Specification: Products List

## Objective

Create an Angular feature that consumes the existing NestJS Products API and displays the available products.

## Backend contract

Base URL:

http://localhost:3000/api

Endpoint:

GET /products

Expected response:

[
  {
    "id": 1,
    "name": "Laptop Lenovo ThinkPad",
    "price": 4500,
    "stock": 10
  }
]

## Domain model

Product:

- id: number
- name: string
- price: number
- stock: number

## Functional requirements

1. Fetch products from GET /api/products.
2. Display each product's:
   - name
   - price
   - stock
3. Display a loading state while the request is pending.
4. Display an empty state when no products are returned.
5. Display an error state when the backend request fails.

## Technical constraints

- Use Angular standalone architecture.
- Use strict TypeScript.
- Use HttpClient.
- Use RxJS.
- Use Angular dependency injection with inject().
- Keep HTTP logic inside ProductsService.
- Do not perform HTTP calls directly from the component.
- Do not use manual subscribe() for data rendered directly in the template.
- Prefer AsyncPipe for Observable consumption.
- Use modern Angular control flow with @if and @for.
- Use track product.id in @for.
- Do not introduce NgRx or another external state-management library.
- Do not use any.
- Do not disable TypeScript strictness.
- Keep the implementation simple and appropriate for the scope.

## Proposed structure

src/app/products/
  components/
    products-list/
  models/
    product.model.ts
  services/
    products.service.ts

## Acceptance criteria

- Application compiles successfully.
- GET /api/products is executed through ProductsService.
- The response is typed as Product[].
- ProductsComponent does not know the backend URL.
- No manual subscription is required for displaying the product list.
- Loading, success, empty and error states are handled.
- No unnecessary external dependencies are introduced.
