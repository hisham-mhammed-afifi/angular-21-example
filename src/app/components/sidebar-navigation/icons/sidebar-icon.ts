import { Component, ChangeDetectionStrategy, input, computed } from '@angular/core';
import type { NavItemIcon } from '../models/nav-item.interface';

/**
 * Reusable icon component for sidebar navigation
 * Renders SVG icons based on the icon name input
 */
@Component({
  selector: 'app-sidebar-icon',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg
      [attr.width]="size()"
      [attr.height]="size()"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      @switch (name()) {
        @case ('home') {
          <path
            d="M2.5 7.5L10 1.667L17.5 7.5V16.667C17.5 17.108 17.325 17.533 17.008 17.85C16.692 18.167 16.267 18.333 15.833 18.333H4.167C3.725 18.333 3.3 18.158 2.983 17.842C2.667 17.525 2.5 17.108 2.5 16.667V7.5Z"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M7.5 18.333V10H12.5V18.333"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        }
        @case ('chatbot') {
          <rect x="2" y="3" width="16" height="12" rx="2" stroke="currentColor" stroke-width="1.5" />
          <path
            d="M6 8H6.01M10 8H10.01M14 8H14.01"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
          />
          <path
            d="M6 17L10 15L14 17"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        }
        @case ('ai') {
          <path
            d="M10 1.667V3.333M10 16.667V18.333M3.333 10H1.667M18.333 10H16.667M15.833 4.167L14.717 5.283M5.283 14.717L4.167 15.833M15.833 15.833L14.717 14.717M5.283 5.283L4.167 4.167"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
          />
          <circle cx="10" cy="10" r="4.167" stroke="currentColor" stroke-width="1.5" />
        }
        @case ('campaign') {
          <path
            d="M3.333 8.333V11.667M8.333 5V15M13.333 7.5V12.5M18.333 6.667V13.333"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
          />
        }
        @case ('chat') {
          <path
            d="M17.5 9.583C17.503 10.625 17.247 11.65 16.758 12.567C16.175 13.667 15.308 14.583 14.242 15.225C13.175 15.867 11.95 16.208 10.7 16.208C9.658 16.212 8.633 15.955 7.717 15.467L2.5 17.5L4.533 12.283C4.045 11.367 3.788 10.342 3.792 9.3C3.792 8.05 4.133 6.825 4.775 5.758C5.417 4.692 6.333 3.825 7.433 3.242C8.35 2.753 9.375 2.497 10.417 2.5H10.833C12.458 2.592 13.992 3.267 15.158 4.408C16.325 5.55 17.033 7.067 17.158 8.683L17.5 9.583Z"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        }
        @case ('marketplace') {
          <path
            d="M5 1.667L2.5 5V16.667C2.5 17.108 2.675 17.533 2.992 17.85C3.308 18.167 3.733 18.333 4.167 18.333H15.833C16.267 18.333 16.692 18.158 17.008 17.842C17.325 17.525 17.5 17.108 17.5 16.667V5L15 1.667H5Z"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path d="M2.5 5H17.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
          <path
            d="M13.333 8.333C13.333 9.217 12.983 10.067 12.358 10.692C11.733 11.317 10.883 11.667 10 11.667C9.117 11.667 8.267 11.317 7.642 10.692C7.017 10.067 6.667 9.217 6.667 8.333"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        }
        @case ('growth') {
          <path
            d="M18.333 5L11.25 12.083L7.083 7.917L1.667 13.333"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M13.333 5H18.333V10"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        }
        @case ('customers') {
          <path
            d="M14.167 17.5V15.833C14.167 14.949 13.816 14.1 13.191 13.475C12.566 12.85 11.717 12.5 10.833 12.5H4.167C3.283 12.5 2.434 12.85 1.809 13.475C1.184 14.1 0.833 14.949 0.833 15.833V17.5"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <circle cx="7.5" cy="5.833" r="3.333" stroke="currentColor" stroke-width="1.5" />
          <path
            d="M19.167 17.5V15.833C19.166 15.087 18.919 14.361 18.464 13.769C18.009 13.177 17.372 12.752 16.65 12.558"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M13.317 2.558C14.041 2.751 14.68 3.176 15.136 3.769C15.592 4.363 15.839 5.091 15.839 5.838C15.839 6.585 15.592 7.313 15.136 7.906C14.68 8.5 14.041 8.925 13.317 9.117"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        }
        @case ('analytics') {
          <path
            d="M16.667 17.5V7.5M10 17.5V2.5M3.333 17.5V11.667"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        }
        @case ('activity') {
          <path
            d="M18.333 10H15L12.5 17.5L7.5 2.5L5 10H1.667"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        }
        @case ('speech') {
          <path
            d="M10 1.667V18.333M6.667 4.167V15.833M3.333 7.5V12.5M13.333 4.167V15.833M16.667 7.5V12.5"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
          />
        }
        @case ('play') {
          <circle cx="10" cy="10" r="7.5" stroke="currentColor" stroke-width="1.5" />
          <path d="M8.333 7.5L12.5 10L8.333 12.5V7.5Z" fill="currentColor" />
        }
        @case ('setup') {
          <path d="M10 7.5V12.5M7.5 10H12.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
          <circle cx="10" cy="10" r="7.5" stroke="currentColor" stroke-width="1.5" />
        }
        @case ('settings') {
          <path
            d="M10 12.5C11.381 12.5 12.5 11.381 12.5 10C12.5 8.619 11.381 7.5 10 7.5C8.619 7.5 7.5 8.619 7.5 10C7.5 11.381 8.619 12.5 10 12.5Z"
            stroke="currentColor"
            stroke-width="1.5"
          />
          <path
            d="M16.167 12.5C16.059 12.747 16.021 13.022 16.059 13.291C16.098 13.56 16.21 13.812 16.383 14.017L16.433 14.067C16.573 14.206 16.684 14.372 16.76 14.555C16.836 14.738 16.875 14.935 16.875 15.133C16.875 15.332 16.836 15.528 16.76 15.711C16.684 15.894 16.573 16.06 16.433 16.2C16.294 16.34 16.128 16.451 15.945 16.527C15.762 16.603 15.565 16.642 15.367 16.642C15.168 16.642 14.972 16.603 14.789 16.527C14.606 16.451 14.44 16.34 14.3 16.2L14.25 16.15C14.045 15.977 13.793 15.865 13.524 15.826C13.255 15.788 12.98 15.826 12.733 15.933C12.491 16.036 12.284 16.207 12.138 16.425C11.991 16.644 11.91 16.9 11.9 17.167V17.5C11.9 17.9 11.741 18.283 11.458 18.566C11.175 18.849 10.792 19.008 10.392 19.008C9.992 19.008 9.608 18.849 9.325 18.566C9.042 18.283 8.883 17.9 8.883 17.5V17.325C8.869 17.051 8.78 16.785 8.623 16.561C8.467 16.336 8.249 16.161 7.997 16.058C7.75 15.951 7.475 15.913 7.206 15.951C6.937 15.99 6.685 16.102 6.48 16.275L6.43 16.325C6.29 16.465 6.124 16.576 5.941 16.652C5.758 16.728 5.562 16.767 5.363 16.767C5.165 16.767 4.968 16.728 4.785 16.652C4.602 16.576 4.436 16.465 4.297 16.325C4.157 16.185 4.046 16.019 3.97 15.836C3.894 15.653 3.855 15.457 3.855 15.258C3.855 15.06 3.894 14.863 3.97 14.68C4.046 14.497 4.157 14.331 4.297 14.192L4.347 14.142C4.52 13.937 4.632 13.685 4.671 13.416C4.709 13.147 4.671 12.872 4.564 12.625C4.461 12.383 4.29 12.176 4.071 12.03C3.853 11.883 3.597 11.802 3.33 11.792H3C2.6 11.792 2.217 11.633 1.934 11.35C1.651 11.067 1.492 10.683 1.492 10.283C1.492 9.883 1.651 9.5 1.934 9.217C2.217 8.934 2.6 8.775 3 8.775H3.175C3.449 8.761 3.715 8.672 3.939 8.515C4.164 8.359 4.339 8.141 4.442 7.889C4.549 7.642 4.587 7.367 4.549 7.098C4.51 6.829 4.398 6.577 4.225 6.372L4.175 6.322C4.035 6.182 3.924 6.016 3.848 5.833C3.772 5.65 3.733 5.454 3.733 5.255C3.733 5.057 3.772 4.86 3.848 4.677C3.924 4.494 4.035 4.328 4.175 4.189C4.315 4.049 4.481 3.938 4.664 3.862C4.847 3.786 5.043 3.747 5.242 3.747C5.44 3.747 5.637 3.786 5.82 3.862C6.003 3.938 6.169 4.049 6.308 4.189L6.358 4.239C6.563 4.412 6.815 4.524 7.084 4.563C7.353 4.601 7.628 4.563 7.875 4.456H7.997C8.239 4.353 8.446 4.182 8.592 3.963C8.739 3.745 8.82 3.489 8.83 3.222V3C8.83 2.6 8.989 2.217 9.272 1.934C9.555 1.651 9.938 1.492 10.338 1.492C10.738 1.492 11.122 1.651 11.405 1.934C11.688 2.217 11.847 2.6 11.847 3V3.175C11.857 3.442 11.938 3.698 12.085 3.916C12.231 4.135 12.438 4.306 12.68 4.409C12.927 4.516 13.202 4.554 13.471 4.516C13.74 4.477 13.992 4.365 14.197 4.192L14.247 4.142C14.387 4.002 14.553 3.891 14.736 3.815C14.919 3.739 15.115 3.7 15.314 3.7C15.512 3.7 15.709 3.739 15.892 3.815C16.075 3.891 16.241 4.002 16.38 4.142C16.52 4.282 16.631 4.448 16.707 4.631C16.783 4.814 16.822 5.01 16.822 5.209C16.822 5.407 16.783 5.604 16.707 5.787C16.631 5.97 16.52 6.136 16.38 6.275L16.33 6.325C16.157 6.53 16.045 6.782 16.006 7.051C15.968 7.32 16.006 7.595 16.113 7.842V7.964C16.216 8.206 16.387 8.413 16.606 8.559C16.824 8.706 17.08 8.787 17.347 8.797H17.669C18.069 8.797 18.452 8.956 18.735 9.239C19.018 9.522 19.177 9.905 19.177 10.305C19.177 10.705 19.018 11.089 18.735 11.372C18.452 11.655 18.069 11.814 17.669 11.814H17.494C17.227 11.824 16.971 11.905 16.752 12.052C16.534 12.198 16.363 12.405 16.26 12.647"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        }
        @default {
          <circle cx="10" cy="10" r="7.5" stroke="currentColor" stroke-width="1.5" />
        }
      }
    </svg>
  `,
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    svg {
      display: block;
    }
  `,
})
export class SidebarIcon {
  /** Icon name to render */
  readonly name = input.required<NavItemIcon>();

  /** Icon size in pixels */
  readonly size = input<number>(20);
}
