<script setup lang="ts">
import { ref } from "vue";

type MenuItem = {
  label: string;
  active?: boolean;
};

const menuItems: MenuItem[] = [
  { label: "Продукт", active: true },
  { label: "Инструкция", active: false },
  { label: "Сертификация", active: false },
];

const isMenuOpen = ref(false);

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value;
};

const closeMenu = () => {
  isMenuOpen.value = false;
};
</script>

<template>
  <header
    class="w-full bg-white border-b border-gray-100 sticky top-0 z-50"
    role="banner"
  >
    <div class="mx-auto px-4 md:px-6 lg:px-8" style="max-width: 1406.77px">
      <div
        class="h-[60px] md:h-[79px] min-h-[60px] md:min-h-[79px] flex items-center justify-between"
      >
        <!-- Left side: Logo, divider, small logo -->
        <div class="flex items-center gap-1 sm:gap-2 md:gap-4 flex-shrink-0">
          <!-- Logo -->
          <img
            src="/images/logo.svg"
            alt="Tropian Tech - Медицинские троакары нового поколения"
            class="h-[40px] md:h-[60px] lg:h-[79px] w-auto object-contain"
            loading="eager"
            width="auto"
            height="auto"
          />

          <!-- Divider Line -->
          <div
            class="bg-[#DAE8FF] flex-shrink-0 w-[1px] h-[20px] md:h-[24px] lg:h-[28.57px] ml-[2px] md:ml-[3px] lg:ml-[4.1px]"
            aria-hidden="true"
          ></div>

          <!-- Small Logo -->
          <a
            href="https://medalliance-group.ru/"
            target="_blank"
            rel="noopener noreferrer"
            class="object-contain flex-shrink-0 ml-2 md:ml-[15px] lg:ml-[19.84px] inline-block focus:outline-none focus:ring-2 focus:ring-[#82A4DB] focus:ring-offset-2 rounded"
            aria-label="МедАльянсГрупп — сайт партнёра"
          >
            <img
              src="/images/logo-small.svg"
              alt="Tropian медицинские технологии"
              class="object-contain w-[120px] h-[18px] md:w-[180px] md:h-[28px] lg:w-[222.22px] lg:h-[34.13px]"
              loading="eager"
              width="auto"
              height="auto"
            />
          </a>
        </div>

        <!-- Right side: Navigation -->
        <nav
          class="hidden md:flex items-center ml-auto gap-4 lg:gap-8"
          role="navigation"
          aria-label="Основная навигация"
        >
          <button
            v-for="item in menuItems"
            :key="item.label"
            :class="[
              'text-[14px] md:text-[16px] lg:text-[18px] leading-[0.79] whitespace-nowrap transition-colors border-0 bg-transparent cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#82A4DB] focus:ring-opacity-50 rounded px-1',
              item.active
                ? 'font-semibold text-[#82A4DB] hover:opacity-80'
                : 'font-normal text-[#A4A4A4] hover:text-[#82A4DB]',
            ]"
            :aria-current="item.active ? 'page' : undefined"
            :aria-label="`Перейти к разделу ${item.label}`"
          >
            {{ item.label }}
          </button>
        </nav>

        <!-- Mobile menu button -->
        <button
          class="md:hidden text-[#82A4DB] p-2 relative z-50 transition-transform duration-300 active:scale-95"
          @click="toggleMenu"
          :aria-expanded="isMenuOpen"
          :aria-controls="'mobile-menu'"
          aria-label="Меню навигации"
        >
          <div class="w-6 h-6 relative">
            <!-- Две линии: в закрытом - горизонтальные, в открытом - крестик -->
            <span
              :class="[
                'absolute left-0 w-full h-0.5 bg-current transition-all duration-300',
                isMenuOpen ? 'rotate-45 top-2.5' : 'top-1.5',
              ]"
            ></span>
            <span
              :class="[
                'absolute left-0 w-full h-0.5 bg-current transition-all duration-300',
                isMenuOpen ? '-rotate-45 top-2.5' : 'top-4',
              ]"
            ></span>
          </div>
        </button>
      </div>

      <!-- Mobile menu overlay -->
      <Transition name="menu">
        <div
          v-if="isMenuOpen"
          class="md:hidden fixed inset-0 bg-black/50 z-40 top-[60px] md:top-[79px]"
          @click="closeMenu"
        ></div>
      </Transition>

      <!-- Mobile menu -->
      <Transition name="slide">
        <nav
          v-if="isMenuOpen"
          class="md:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-100 shadow-lg z-50"
        >
          <div class="px-4 py-4 space-y-4">
            <span
              v-for="item in menuItems"
              :key="item.label"
              :class="[
                'block text-[18px] leading-tight cursor-pointer transition-colors py-2',
                item.active
                  ? 'font-semibold text-[#82A4DB]'
                  : 'font-normal text-[#A4A4A4]',
              ]"
              @click="closeMenu"
            >
              {{ item.label }}
            </span>
          </div>
        </nav>
      </Transition>
    </div>
  </header>
</template>

<style scoped>
header {
  display: block !important;
  visibility: visible !important;
}

/* Menu overlay animation */
.menu-enter-active,
.menu-leave-active {
  transition: opacity 0.3s ease;
}

.menu-enter-from,
.menu-leave-to {
  opacity: 0;
}

/* Slide menu animation */
.slide-enter-active {
  transition:
    transform 0.3s ease-out,
    opacity 0.3s ease-out;
}

.slide-leave-active {
  transition:
    transform 0.3s ease-in,
    opacity 0.3s ease-in;
}

.slide-enter-from {
  transform: translateY(-100%);
  opacity: 0;
}

.slide-leave-to {
  transform: translateY(-100%);
  opacity: 0;
}
</style>
