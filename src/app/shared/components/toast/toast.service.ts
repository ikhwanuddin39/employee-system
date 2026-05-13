import { Injectable, signal } from '@angular/core';

export type ToastType = 'success' | 'warning' | 'danger' | 'info';

export interface Toast {
   id: number;
   message: string;
   type: ToastType;
}

@Injectable({
   providedIn: 'root',
})
export class ToastService {
   readonly toasts = signal<Toast[]>([]);
   private counter = 0;

   show(message: string, type: ToastType = 'info', duration = 3000): void {
      const id = ++this.counter;

      this.toasts.update((list) => [...list, { id, message, type }]);

      setTimeout(() => this.dismiss(id), duration);
   }

   dismiss(id: number): void {
      this.toasts.update((list) => list.filter((t) => t.id !== id));
   }
}