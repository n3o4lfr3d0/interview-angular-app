# Feature Specification: Reactive Product Search

## Objective

Add a reactive product search to ProductsList using Angular Reactive Forms and RxJS.

## Backend

Add:

GET /api/products/search?q={query}

Behavior:

- Empty query returns all products.
- Non-empty query performs case-insensitive matching against product.name.

## Angular

ProductsService must expose:

searchProducts(query: string): Observable<Product[]>

ProductsList must expose a non-nullable FormControl<string> for search.

Use the following reactive flow:

searchControl.valueChanges
→ startWith('')
→ trim
→ debounceTime(300)
→ distinctUntilChanged()
→ switchMap()

The component must keep a single:

Observable<ProductsViewState>

for template rendering.

Each HTTP request must produce:

loading
→ success

or:

loading
→ error

## State

Use the existing discriminated union:

type ProductsViewState =
  | { status: 'loading' }
  | { status: 'success'; products: Product[] }
  | { status: 'error'; message: string };

## Template

Add a search input bound with:

[formControl]="searchControl"

Continue using exactly one AsyncPipe for productsState$.

Use:

@if
@for
track product.id
@empty

## Constraints

- Do not manually subscribe to searchControl.valueChanges.
- Do not use Subjects.
- Do not use Signals for search state.
- Do not use NgRx.
- Do not add external dependencies.
- Do not duplicate HTTP subscriptions.
- Do not use any.
- Preserve OnPush.
- Preserve lazy loading.
- Keep HTTP calls inside ProductsService.

## Acceptance criteria

1. Initial page load displays all products.
2. Typing does not execute a request on every keystroke.
3. Duplicate consecutive search terms do not trigger duplicate searches.
4. A newer search supersedes the previous search.
5. Empty query returns all products.
6. Errors do not permanently stop subsequent searches.
7. Exactly one AsyncPipe consumes productsState$.
8. ng build succeeds.
