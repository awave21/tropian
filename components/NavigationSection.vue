<script setup lang="ts">
import { ref, computed, onMounted, nextTick, watch } from "vue";

const props = withDefaults(defineProps<{ activeSection?: string }>(), {
  activeSection: "О ТРОАКАРЕ",
});

const emit = defineEmits<{ (e: "select", label: string): void }>();

const navItems = [
  { label: "О ТРОАКАРЕ" },
  { label: "ХАРАКТЕРИСТИКИ" },
  { label: "СИСТЕМА ФИЛЬТРАЦИИ" },
];

const containerRef = ref<HTMLElement | null>(null);
const backgroundRef = ref<HTMLElement | null>(null);
const textActiveIndex = ref(0);

const activeIndex = computed(() => {
  const idx = navItems.findIndex((item) => item.label === props.activeSection);
  return idx >= 0 ? idx : 0;
});

const updateBackgroundPosition = (index: number) => {
  if (!containerRef.value || !backgroundRef.value) return;

  const buttons = containerRef.value.querySelectorAll(".nav-button");
  const targetButton = buttons[index] as HTMLElement;

  if (targetButton) {
    const containerRect = containerRef.value.getBoundingClientRect();
    const buttonRect = targetButton.getBoundingClientRect();

    const left = buttonRect.left - containerRect.left;
    const width = buttonRect.width;

    backgroundRef.value.style.left = `${left}px`;
    backgroundRef.value.style.width = `${width}px`;
    textActiveIndex.value = index;
  }
};

const handleMouseEnter = (index: number) => {
  updateBackgroundPosition(index);
};

const handleMouseLeave = () => {
  updateBackgroundPosition(activeIndex.value);
};

const handleClick = (index: number) => {
  const label = navItems[index].label;
  emit("select", label);
  updateBackgroundPosition(index);
};

watch(activeIndex, (idx) => {
  textActiveIndex.value = idx;
  nextTick(() => updateBackgroundPosition(idx));
});

onMounted(() => {
  nextTick(() => {
    textActiveIndex.value = activeIndex.value;
    updateBackgroundPosition(activeIndex.value);
  });
});
</script>

<template>
  <div
    class="mx-auto py-3 sm:py-4 md:py-6 lg:py-8 px-4 md:px-6 lg:px-8"
    style="max-width: 1406.77px"
  >
    <div
      ref="containerRef"
      class="bg-[#F3F4FF] rounded-[16px] sm:rounded-[20px] md:rounded-[28px] p-1 md:p-1.5 lg:p-2 flex flex-row items-center justify-between gap-1 md:gap-2 nav-container relative overflow-x-auto"
    >
      <!-- Градиентный фон активной вкладки -->
      <div
        ref="backgroundRef"
        class="nav-background absolute bg-gradient-to-br from-[#DAE8FF] to-[#82A4DB] rounded-[14px] md:rounded-[16px] lg:rounded-[21px] h-[calc(100%-8px)] md:h-[calc(100%-12px)] lg:h-[calc(100%-16px)] top-1 md:top-1.5 lg:top-2 transition-all duration-500 ease-in-out"
        :style="{ left: '0', width: '0' }"
      />

      <div
        v-for="(item, index) in navItems"
        :key="item.label"
        class="nav-item relative z-10 cursor-pointer flex-shrink-0"
        @mouseenter="handleMouseEnter(index)"
        @mouseleave="handleMouseLeave"
        @click="handleClick(index)"
      >
        <div
          class="nav-button rounded-[14px] md:rounded-[16px] lg:rounded-[21px] py-2 md:py-2.5 lg:py-3 px-3 md:px-4 lg:px-6 text-center"
        >
          <span
            :class="[
              'font-montserrat font-semibold text-[10px] sm:text-[11px] md:text-[14px] lg:text-[16px] xl:text-[18px] sm:uppercase whitespace-nowrap transition-colors duration-500 ease-in-out',
              textActiveIndex === index ? 'text-white' : 'text-[#82A4DB]',
            ]"
          >
            {{ item.label }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.nav-container {
  min-height: 44px;
}

@media (min-width: 640px) {
  .nav-container {
    min-height: 50px;
  }
}

@media (min-width: 1024px) {
  .nav-container {
    min-height: 60px;
  }
}

.nav-container::-webkit-scrollbar {
  display: none;
}

.nav-container {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
