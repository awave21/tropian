<script setup lang="ts">
const features = [
  {
    id: "1",
    title: "Высокая видимость",
    description:
      "Прозрачная канюля обеспечивает возможность визуального контроля на каждом этапе операции",
    icon: "/images/icon-visibility-alt.svg",
    line: "/images/vector-line-1.svg",
    className: "top-[5%] left-[5%]",
  },
  {
    id: "2",
    title: "Двойной уплотнитель",
    description: "Минимальная утечка СО2 во время работы",
    icon: "/images/icon-seal-alt.svg",
    className: "top-[5%] right-[5%]",
  },
  {
    id: "3",
    title: "Наконечник троакара без лезвия",
    description: "Быстрое восстановление тканей пациента",
    icon: "/images/icon-tip-alt.svg",
    className: "bottom-[5%] left-[5%]",
  },
  {
    id: "4",
    title: "Встроенная система фильтрации",
    description: "Троакар оснащен фильтром для дыма с возможностью вкл./выкл.",
    icon: "/images/icon-filter-alt.svg",
    line: "/images/vector-line-2.svg",
    className: "bottom-[5%] right-[5%]",
  },
];
</script>

<template>
  <section
    class="mx-auto py-10 md:py-16 lg:py-20 px-4 md:px-6 lg:px-8"
    style="max-width: 1406.77px"
  >
    <!-- Desktop Layout -->
    <div
      class="hidden lg:block relative bg-gradient-to-br from-[#DAE8FF] to-[rgba(239,245,255,0.47)] rounded-[28px] min-h-[700px] flex items-center justify-center p-12 overflow-hidden"
    >
      <!-- Vector Lines -->
      <div class="absolute inset-0 z-0 pointer-events-none">
        <img
          src="/images/vector-line-1.svg"
          alt=""
          class="absolute top-[15%] left-[25%] w-[200px]"
        />
        <img
          src="/images/vector-line-2.svg"
          alt=""
          class="absolute bottom-[15%] right-[25%] w-[200px]"
        />
      </div>

      <!-- Main Trocar Image -->
      <div
        class="relative z-10 max-w-[600px] mx-auto flex justify-center hover:scale-105 transition-transform duration-500"
      >
        <img
          src="/images/trocar-detail.png"
          alt="Trocar Detail"
          class="w-full h-auto max-w-full"
        />
      </div>

      <!-- Features Overlay -->
      <div
        v-for="feature in features"
        :key="feature.id"
        :class="[
          'flex flex-col items-center absolute z-20 max-w-[280px] text-center p-4',
          feature.className,
        ]"
      >
        <div
          class="bg-white/40 backdrop-blur-sm rounded-full p-4 mb-4 shadow-sm border border-white/20"
        >
          <img :src="feature.icon" alt="" class="w-24 h-24 object-contain" />
        </div>
        <h3
          class="font-bold text-[18px] text-[#82A4DB] uppercase mb-2 leading-tight"
        >
          {{ feature.title }}
        </h3>
        <p class="text-[14px] text-[#82A4DB] font-medium leading-snug">
          {{ feature.description }}
        </p>
      </div>
    </div>

    <!-- Mobile Layout -->
    <div
      class="lg:hidden relative bg-gradient-to-br from-[#DAE8FF] to-[rgba(239,245,255,0.47)] rounded-[20px] md:rounded-[28px] p-4 md:p-6 overflow-hidden"
    >
      <div class="flex flex-col gap-4 md:gap-6">
        <!-- Первые две карточки -->
        <div class="grid grid-cols-2 gap-3 md:gap-4">
          <div
            v-for="feature in features.slice(0, 2)"
            :key="feature.id"
            class="text-center bg-white/50 backdrop-blur-md rounded-[16px] md:rounded-[20px] p-3 md:p-4 border border-white/30"
          >
            <img
              :src="feature.icon"
              alt=""
              class="w-12 h-12 md:w-16 md:h-16 mx-auto mb-2 md:mb-3"
            />
            <h3
              class="font-bold text-[11px] md:text-[13px] text-primary uppercase mb-1 md:mb-2 leading-tight"
            >
              {{ feature.title }}
            </h3>
            <p
              class="text-[9px] md:text-[11px] text-primary font-medium leading-tight"
            >
              {{ feature.description }}
            </p>
          </div>
        </div>

        <!-- Изображение троакара в центре -->
        <div class="flex justify-center my-2 md:my-4">
          <div class="relative z-10 w-full max-w-[200px] md:max-w-[300px]">
            <img
              src="/images/trocar-detail.png"
              alt="Trocar Detail"
              class="w-full h-auto"
            />
          </div>
        </div>

        <!-- Последние две карточки -->
        <div class="grid grid-cols-2 gap-3 md:gap-4">
          <div
            v-for="feature in features.slice(2, 4)"
            :key="feature.id"
            class="text-center bg-white/50 backdrop-blur-md rounded-[16px] md:rounded-[20px] p-3 md:p-4 border border-white/30"
          >
            <img
              :src="feature.icon"
              alt=""
              class="w-12 h-12 md:w-16 md:h-16 mx-auto mb-2 md:mb-3"
            />
            <h3
              class="font-bold text-[11px] md:text-[13px] text-primary uppercase mb-1 md:mb-2 leading-tight"
            >
              {{ feature.title }}
            </h3>
            <p
              class="text-[9px] md:text-[11px] text-primary font-medium leading-tight"
            >
              {{ feature.description }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
