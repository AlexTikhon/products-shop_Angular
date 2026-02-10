import { Injectable, computed, signal } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { catchError, delay, finalize, retry, tap, throwError } from 'rxjs';
import { IProduct } from '../models/product';
import { ErrorService } from './error.service';

@Injectable({ providedIn: 'root' })
export class ProductsService {
  private readonly _products = signal<IProduct[]>([]);
  private readonly _loading = signal(false);
  private readonly _term = signal('');

  readonly products = this._products.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly term = this._term.asReadonly();

  readonly filteredProducts = computed(() => {
    const search = this._term().trim().toLowerCase();
    if (!search) return this._products();
    return this._products().filter((p: IProduct) =>
      p.title.toLowerCase().includes(search)
    );
  });

  constructor(
    private http: HttpClient,
    private errorService: ErrorService
  ) { }

  setTerm(value: string) {
    this._term.set(value);
  }

  getAll() {
    this._loading.set(true);

    return this.http.get<IProduct[]>('https://fakestoreapi.com/products', {
      params: new HttpParams({ fromObject: { limit: 5 } })
    }).pipe(
      delay(200),
      retry(2),
      tap(products => this._products.set(products)),
      catchError(this.errorHandler.bind(this)),
      finalize(() => this._loading.set(false))
    );
  }

  create(product: IProduct) {
    return this.http.post<IProduct>('https://fakestoreapi.com/products', product).pipe(
      tap(prod => this._products.update(prev => [...prev, prod])),
      catchError(this.errorHandler.bind(this))
    );
  }

  private errorHandler(error: HttpErrorResponse) {
    this.errorService.handle(error.message || 'Unknown error');
    return throwError(() => error);
  }
}
