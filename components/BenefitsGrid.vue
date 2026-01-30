<script setup lang="ts">
const keyBenefits = [
  {
    title: "ЭРГОНОМИЧНЫЙ ДИЗАЙН",
    description: "легкое введение и стабильная фиксация троакара",
  },
  {
    title: "НАКОНЕЧНИК БЕЗ ЛЕЗВИЯ",
    description:
      "минимальная травматизация тканей и ускоренное восстановление пациента",
  },
  {
    title: "УНИВЕРСАЛЬНОЕ УПЛОТНЕНИЕ",
    description:
      "совместимость с инструментами Ø 5-12 мм (для троакаров 11 и 12 мм) без адаптеров",
  },
  {
    title: "СТАБИЛЬНАЯ КАНЮЛЯ",
    description: "надёжная фиксация в брюшной стенке",
  },
];
</script>

<template>
  <section
    class="mx-auto pb-8 sm:pb-10 md:pb-16 lg:pb-20 px-4 md:px-6 lg:px-8"
    style="max-width: 1406.77px"
  >
    <div
      class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6"
    >
      <div
        v-for="(benefit, index) in keyBenefits"
        :key="index"
        class="bg-[#82A4DB] rounded-[16px] sm:rounded-[20px] md:rounded-[24px] p-4 md:p-6 border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
      >
        <h3
          class="font-montserrat font-medium text-[20px] leading-[1.1] uppercase text-center text-white mb-2 md:mb-3"
        >
          {{ benefit.title }}
        </h3>
        <div
          class="h-0 border-t-[1.59px] border-solid border-[#DAE8FF] w-full max-w-[270px] mx-auto mb-3 md:mb-4"
          aria-hidden="true"
        />
        <p
          class="text-white font-medium text-[12px] md:text-[14px] lg:text-[15px] leading-snug opacity-95"
        >
          {{ benefit.description }}
        </p>
      </div>
    </div>
  </section>
</template>
