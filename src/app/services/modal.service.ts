import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ModalService {
  private readonly _isVisible = signal(false);
  readonly isVisible = this._isVisible.asReadonly();

  open() { this._isVisible.set(true); }
  close() { this._isVisible.set(false); }
}
