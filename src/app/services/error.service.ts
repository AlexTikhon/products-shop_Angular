import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ErrorService {
  private readonly _error = signal('');
  readonly error = this._error.asReadonly();

  handle(message: string) {
    this._error.set(message);
  }

  clear() {
    this._error.set('');
  }
}
