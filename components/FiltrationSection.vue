<script setup lang="ts">
const bullets = [
  "улучшает визуализацию операционного поля;",
  "снижает концентрацию токсичных аэрозолей;",
  "обеспечивает безопасность персонала и пациента.",
];
</script>

<template>
  <section
    class="mx-auto py-8 sm:py-10 md:py-16 lg:py-20 px-4 md:px-6 lg:px-8"
    style="max-width: 1406.77px"
  >
    <div
      class="bg-[#82A4DB] rounded-[20px] md:rounded-[28px] p-6 md:p-8 lg:p-10"
    >
      <h2
        class="font-montserrat font-medium text-[32px] leading-[1.16] uppercase text-center text-white"
      >
        Инновационная встроенная система фильтрации хирургического дыма
      </h2>

      <div
        class="h-0 border-t-[1.59px] border-solid border-[#DAE8FF] w-full max-w-[1330px] mx-auto my-4 md:my-6"
        aria-hidden="true"
      />

      <div class="max-w-[900px] mx-auto flex flex-col items-center">
        <p
          class="text-white/95 font-medium text-[18px] md:text-[19px] lg:text-[20px] leading-relaxed mb-4 md:mb-6 text-center"
        >
          Трёхслойный фильтр очищает операционное поле от хирургического дыма:
        </p>
        <ul class="space-y-2 md:space-y-3 list-none pl-0 w-full max-w-[600px]">
          <li
            v-for="(item, index) in bullets"
            :key="index"
            class="flex items-start gap-3 text-white/95 font-medium text-[14px] md:text-[16px] lg:text-[17px] leading-[1.2]"
          >
            <span
              class="w-[6px] h-[6px] md:w-[8px] md:h-[8px] rounded-full bg-white flex-shrink-0 mt-1.5"
            />
            <span class="text-left flex-1 min-w-0">{{ item }}</span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
