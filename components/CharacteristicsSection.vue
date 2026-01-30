<script setup lang="ts">
const trocarSystemRows = [
  {
    art: "ZT-10",
    desc: "Одноразовый безлезвийный троакар Ø5 мм",
    length: "70 мм",
    qty: "10 шт./упак.",
  },
  {
    art: "ZT-20",
    desc: "Одноразовый безлезвийный троакар Ø11 мм",
    length: "100 мм",
    qty: "10 шт./упак.",
  },
  {
    art: "ZT-30",
    desc: "Одноразовый безлезвийный троакар Ø12 мм",
    length: "75 мм",
    qty: "10 шт./упак.",
  },
  {
    art: "ZT-40",
    desc: "Одноразовый безлезвийный троакар Ø12 мм",
    length: "100 мм",
    qty: "10 шт./упак.",
  },
  {
    art: "ZTC-10",
    desc: "Одноразовый безлезвийный троакар Ø5 мм",
    length: "70 мм",
    qty: "10 шт./упак.",
  },
  {
    art: "ZTC-30",
    desc: "Одноразовый безлезвийный троакар Ø12 мм",
    length: "75 мм",
    qty: "10 шт./упак.",
  },
  {
    art: "ZTC-40",
    desc: "Одноразовый безлезвийный троакар Ø12 мм",
    length: "100 мм",
    qty: "10 шт./упак.",
  },
];

const filtrationSystemRows = [
  {
    art: "ZT-12F",
    desc: "Одноразовый безлезвийный троакар с фильтром Ø5 мм",
    length: "70 мм",
    qty: "10 шт./упак.",
  },
  {
    art: "ZT-22F",
    desc: "Одноразовый безлезвийный троакар с фильтром Ø11 мм",
    length: "100 мм",
    qty: "10 шт./упак.",
  },
  {
    art: "NZT-30F",
    desc: "Одноразовый безлезвийный троакар с фильтром Ø12 мм",
    length: "75 мм",
    qty: "10 шт./упак.",
  },
  {
    art: "NZT-40F",
    desc: "Одноразовый безлезвийный троакар с фильтром Ø12 мм",
    length: "100 мм",
    qty: "10 шт./упак.",
  },
];
</script>

<template>
  <section
    id="characteristics"
    class="mx-auto py-10 md:py-16 lg:py-20 px-4 md:px-6 lg:px-8"
    style="max-width: 1406.77px"
  >
    <h2
      class="font-montserrat font-bold text-[#4A5C9F] text-[24px] md:text-[28px] lg:text-[32px] uppercase mb-8 md:mb-10 text-left"
    >
      Спецификация троакара TROPIAN
    </h2>

    <!-- Таблица 1: Троакарная система Tropian -->
    <div class="mb-10 md:mb-14">
      <div
        class="bg-[#82A4DB] rounded-[16px] md:rounded-[20px] py-3 md:py-4 px-4 md:px-6 inline-block mb-4 md:mb-6"
      >
        <h3
          class="font-montserrat font-medium text-white text-[14px] md:text-[16px] lg:text-[18px] uppercase"
        >
          Троакарная система Tropian
        </h3>
      </div>
      <div
        class="overflow-x-auto rounded-[16px] md:rounded-[20px] border border-[#DAE8FF] shadow-sm"
      >
        <table class="w-full border-collapse text-left">
          <thead>
            <tr class="bg-[#DAE8FF]/80">
              <th
                class="font-montserrat font-bold text-[#4A5C9F] text-[12px] md:text-[14px] uppercase py-3 px-4 rounded-tl-[16px]"
              >
                Артикул
              </th>
              <th
                class="font-montserrat font-bold text-[#4A5C9F] text-[12px] md:text-[14px] uppercase py-3 px-4"
              >
                Описание
              </th>
              <th
                class="font-montserrat font-bold text-[#4A5C9F] text-[12px] md:text-[14px] uppercase py-3 px-4"
              >
                Длина
              </th>
              <th
                class="font-montserrat font-bold text-[#4A5C9F] text-[12px] md:text-[14px] uppercase py-3 px-4 rounded-tr-[16px]"
              >
                Кол-во
              </th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(row, i) in trocarSystemRows"
              :key="row.art"
              :class="
                i < trocarSystemRows.length - 1
                  ? 'border-b border-gray-200'
                  : ''
              "
            >
              <td
                class="bg-[#DAE8FF]/40 font-medium text-[#4A5C9F] text-[12px] md:text-[14px] py-3 px-4"
              >
                {{ row.art }}
              </td>
              <td
                class="bg-white text-gray-800 text-[12px] md:text-[14px] py-3 px-4"
              >
                {{ row.desc }}
              </td>
              <td
                class="bg-white text-gray-800 text-[12px] md:text-[14px] py-3 px-4"
              >
                {{ row.length }}
              </td>
              <td
                class="bg-white text-gray-800 text-[12px] md:text-[14px] py-3 px-4"
              >
                {{ row.qty }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Таблица 2: Система фильтрации троакаров Tropian -->
    <div>
      <div
        class="bg-[#82A4DB] rounded-[16px] md:rounded-[20px] py-3 md:py-4 px-4 md:px-6 inline-block mb-4 md:mb-6"
      >
        <h3
          class="font-montserrat font-medium text-white text-[14px] md:text-[16px] lg:text-[18px] uppercase"
        >
          Система фильтрации троакаров Tropian
        </h3>
      </div>
      <div
        class="overflow-x-auto rounded-[16px] md:rounded-[20px] border border-[#DAE8FF] shadow-sm"
      >
        <table class="w-full border-collapse text-left">
          <thead>
            <tr class="bg-[#DAE8FF]/80">
              <th
                class="font-montserrat font-bold text-[#4A5C9F] text-[12px] md:text-[14px] uppercase py-3 px-4 rounded-tl-[16px]"
              >
                Артикул
              </th>
              <th
                class="font-montserrat font-bold text-[#4A5C9F] text-[12px] md:text-[14px] uppercase py-3 px-4"
              >
                Описание
              </th>
              <th
                class="font-montserrat font-bold text-[#4A5C9F] text-[12px] md:text-[14px] uppercase py-3 px-4"
              >
                Длина
              </th>
              <th
                class="font-montserrat font-bold text-[#4A5C9F] text-[12px] md:text-[14px] uppercase py-3 px-4 rounded-tr-[16px]"
              >
                Кол-во
              </th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(row, i) in filtrationSystemRows"
              :key="row.art"
              :class="
                i < filtrationSystemRows.length - 1
                  ? 'border-b border-gray-200'
                  : ''
              "
            >
              <td
                class="bg-[#DAE8FF]/40 font-medium text-[#4A5C9F] text-[12px] md:text-[14px] py-3 px-4"
              >
                {{ row.art }}
              </td>
              <td
                class="bg-white text-gray-800 text-[12px] md:text-[14px] py-3 px-4"
              >
                {{ row.desc }}
              </td>
              <td
                class="bg-white text-gray-800 text-[12px] md:text-[14px] py-3 px-4"
              >
                {{ row.length }}
              </td>
              <td
                class="bg-white text-gray-800 text-[12px] md:text-[14px] py-3 px-4"
              >
                {{ row.qty }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>
