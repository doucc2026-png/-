import { Component, inject, OnInit, effect, computed, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ContentService, AppContent } from './services/content.service';
import { MatIconModule } from '@angular/material/icon';
import { animate, stagger } from 'motion';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, MatIconModule, RouterLink],
  template: `
    <div class="relative w-full min-h-screen">
      <!-- Background Image -->
      @if (backgroundImageUrl()) {
        <div class="absolute top-0 left-0 w-full h-[80vh] z-0 overflow-hidden">
          <img [src]="backgroundImageUrl()" class="w-full h-full object-cover" alt="Background" referrerpolicy="no-referrer">
          <div class="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>
          <div class="absolute bottom-0 w-full h-40 bg-gradient-to-t from-[#f8fafc] dark:from-[#141210] to-transparent transition-colors duration-300"></div>
        </div>
      }

      <div class="max-w-[1600px] mx-auto px-8 lg:px-24 py-32 relative z-10">
        <div class="text-center mb-32 hero-section h-[40vh] flex flex-col justify-center items-center">
          <h1 class="text-6xl md:text-9xl font-black tracking-tighter mb-8 drop-shadow-2xl" [ngClass]="backgroundImageUrl() ? 'text-white' : 'text-black dark:text-white'">探索世界</h1>
          <p class="text-2xl md:text-3xl font-bold tracking-widest max-w-3xl mx-auto drop-shadow-lg mb-10" [ngClass]="backgroundImageUrl() ? 'text-gray-100' : 'text-gray-800 dark:text-gray-300'">
            欢迎来到星界航影，记录生活，分享每一个值得被看见的瞬间。
          </p>
        </div>

        @if (contentService.loading()) {
          <div class="flex justify-center items-center py-40">
            <mat-icon class="animate-spin text-6xl text-orange-500">sync</mat-icon>
          </div>
        } @else {
          
          <!-- Videos Section -->
          @if (videos().length > 0) {
            <div class="mb-20">
              <div class="flex justify-between items-center mb-10">
                <h2 class="text-3xl font-black tracking-widest text-black dark:text-white">星影 (视频)</h2>
                @if (videos().length > 4) {
                  <a routerLink="/videos" class="text-orange-500 font-bold hover:text-orange-600 flex items-center gap-1 transition-colors">
                    更多精彩 <mat-icon class="text-sm">arrow_forward_ios</mat-icon>
                  </a>
                }
              </div>
              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                @for (item of videos().slice(0, 4); track item.id) {
                  <div class="photo-frame flex flex-col group cursor-pointer" [routerLink]="['/videos']">
                    <!-- Media Player / Viewer -->
                    <div class="overflow-hidden bg-gray-50 dark:bg-zinc-900 rounded-[16px] relative mb-4 h-56 flex items-center justify-center shadow-sm hover:shadow-xl transition-shadow">
                      @if (item.thumbnailUrl) {
                        <img [src]="item.thumbnailUrl" class="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" alt="Video Thumbnail" referrerpolicy="no-referrer">
                      } @else {
                        <div class="w-full h-full bg-black group-hover:scale-105 transition-transform duration-700"></div>
                      }
                      <div class="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-700"></div>
                      <mat-icon class="absolute text-white text-6xl drop-shadow-2xl z-10 pointer-events-none transform group-hover:scale-110 transition-transform">play_circle_filled</mat-icon>
                    </div>
                    <!-- Content Info -->
                    <div class="px-2 flex flex-col flex-1">
                      <h3 class="text-xl font-black mb-2 tracking-wide text-black dark:text-white line-clamp-1">{{ item.title }}</h3>
                      <p class="text-gray-500 dark:text-gray-400 text-sm line-clamp-2 leading-relaxed font-medium">{{ item.description }}</p>
                    </div>
                  </div>
                }
              </div>
            </div>
          }

          <!-- Images Section -->
          @if (images().length > 0) {
            <div class="mb-20">
              <div class="flex justify-between items-center mb-10">
                <h2 class="text-3xl font-black tracking-widest text-black dark:text-white">星像 (图片)</h2>
                @if (images().length > 4) {
                  <a routerLink="/images" class="text-orange-500 font-bold hover:text-orange-600 flex items-center gap-1 transition-colors">
                    更多精彩 <mat-icon class="text-sm">arrow_forward_ios</mat-icon>
                  </a>
                }
              </div>
              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                @for (item of images().slice(0, 4); track item.id) {
                  <div class="photo-frame flex flex-col group cursor-pointer" [routerLink]="['/images']">
                    <div class="overflow-hidden bg-gray-50 dark:bg-zinc-900 rounded-[16px] relative mb-4 h-56 flex items-center justify-center shadow-sm hover:shadow-xl transition-shadow">
                      <img [src]="item.thumbnailUrl || item.fileUrl" [alt]="item.title" class="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" referrerpolicy="no-referrer">
                    </div>
                    <div class="px-2 flex flex-col flex-1">
                      <h3 class="text-xl font-black mb-2 tracking-wide text-black dark:text-white line-clamp-1">{{ item.title }}</h3>
                      <p class="text-gray-500 dark:text-gray-400 text-sm line-clamp-2 leading-relaxed font-medium">{{ item.description }}</p>
                    </div>
                  </div>
                }
              </div>
            </div>
          }

          <!-- Articles Section -->
          @if (articles().length > 0) {
            <div class="mb-20">
              <div class="flex justify-between items-center mb-10">
                <h2 class="text-3xl font-black tracking-widest text-black dark:text-white">星文 (文章)</h2>
                @if (articles().length > 4) {
                  <a routerLink="/articles" class="text-orange-500 font-bold hover:text-orange-600 flex items-center gap-1 transition-colors">
                    更多精彩 <mat-icon class="text-sm">arrow_forward_ios</mat-icon>
                  </a>
                }
              </div>
              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                @for (item of articles().slice(0, 4); track item.id) {
                  <div class="photo-frame flex flex-col group cursor-pointer" [routerLink]="['/articles']">
                    <div class="overflow-hidden rounded-[16px] relative mb-4 h-56 shadow-sm hover:shadow-xl transition-shadow">
                      <div class="absolute inset-0 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-zinc-800 dark:to-zinc-900 flex flex-col justify-center items-center p-6 text-center transform group-hover:scale-105 transition-transform duration-700">
                        <mat-icon class="text-blue-300 dark:text-blue-700 text-6xl mb-4 opacity-70">menu_book</mat-icon>
                        <p class="text-gray-800 dark:text-gray-300 font-medium line-clamp-3 text-sm leading-relaxed">{{ item.content }}</p>
                      </div>
                    </div>
                    <div class="px-2 flex flex-col flex-1">
                      <h3 class="text-xl font-black mb-2 tracking-wide text-black dark:text-white line-clamp-1">{{ item.title }}</h3>
                      <p class="text-gray-500 dark:text-gray-400 text-sm line-clamp-2 leading-relaxed font-medium">{{ item.description }}</p>
                    </div>
                  </div>
                }
              </div>
            </div>
          }
        }
      </div>
    </div>
  `
})
export class HomeComponent implements OnInit {
  contentService = inject(ContentService);
  private platformId = inject(PLATFORM_ID);

  videos = computed(() => {
    return this.contentService.filteredContents().filter((c: AppContent) => c.type === 'video');
  });

  images = computed(() => {
    return this.contentService.filteredContents().filter((c: AppContent) => c.type === 'image');
  });

  articles = computed(() => {
    return this.contentService.filteredContents().filter((c: AppContent) => c.type === 'article');
  });

  backgroundImageUrl = computed(() => {
    const bg = this.contentService.contents().find(c => c.type === 'background');
    return bg ? bg.fileUrl : null;
  });

  constructor() {
    effect(() => {
      const v = this.videos();
      const i = this.images();
      const a = this.articles();
      if ((v.length >= 0 || i.length >= 0 || a.length >= 0) && isPlatformBrowser(this.platformId)) {
        setTimeout(() => {
          const hero = document.querySelector('.hero-section');
          if (hero) {
            animate(
              hero,
              { opacity: [0, 1], y: [40, 0] },
              { duration: 1, ease: 'easeOut' }
            );
          }
          
          const cards = document.querySelectorAll('.photo-frame');
          if (cards.length) {
            animate(
              cards,
              { opacity: [0, 1], y: [50, 0] },
              { delay: stagger(0.15), duration: 0.8, ease: 'easeOut' }
            );
          }
        }, 50);
      }
    });
  }

  ngOnInit() {
    this.contentService.loadContents();
  }
}
