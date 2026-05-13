import { Component, inject } from '@angular/core';
import { NgClass } from '@angular/common';
import { Toast, ToastService } from './toast.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [NgClass],
  templateUrl: './toast.html',
})
export class ToastComponent {
  readonly toastService = inject(ToastService);

  colorClass(toast: Toast): string {
    const map: Record<string, string> = {
      success: 'bg-green-500 text-white',
      warning: 'bg-yellow-400 text-gray-900',
      danger: 'bg-red-500 text-white',
      info: 'bg-blue-500 text-white',
    };
    return map[toast.type] ?? 'bg-gray-700 text-white';
  }
}