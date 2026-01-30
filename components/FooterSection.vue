<script setup lang="ts">
</script>

<template>
  <footer class="mx-auto mt-10 md:mt-16 lg:mt-20 pb-8 md:pb-12 px-4 md:px-6 lg:px-8" style="max-width: 1406.77px;">
    <!-- Header/Logo Area -->
    <div class="flex flex-col md:flex-row justify-between items-center mb-8 md:mb-12 py-6 md:py-8 border-b border-[#DAE8FF]">
      <img src="/images/logo.svg" alt="Tropian Tech Logo" class="h-12 md:h-14 lg:h-16 mb-4 md:mb-0" />
      <div class="flex flex-wrap justify-center md:justify-end gap-4 md:gap-6 lg:gap-8">
        <span class="text-[#A4A4A4] font-semibold text-sm md:text-base uppercase">Продукт</span>
        <span class="text-[#A4A4A4] font-normal text-sm md:text-base uppercase">Инструкция</span>
        <span class="text-[#A4A4A4] font-normal text-sm md:text-base uppercase">Сертификация</span>
      </div>
    </div>

    <!-- Contact Info Card -->
    <div class="bg-primary rounded-t-[20px] md:rounded-t-[28px] p-6 md:p-8 lg:p-16 text-white relative overflow-hidden">
      <!-- Background Logo -->
      <div class="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
        <img src="/images/footer-brand.svg" alt="" class="w-[80%] h-auto" />
      </div>

      <div class="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 lg:gap-12">
        <div>
          <h3 class="font-bold text-[16px] md:text-[18px] uppercase mb-4 md:mb-6">Контакты</h3>
          <p class="text-[14px] md:text-[16px] lg:text-[18px] font-medium leading-relaxed">
            +7 (495) 664-67-53<br />
            +7 (929) 550-70-79
          </p>
        </div>
        <div>
          <h3 class="font-bold text-[16px] md:text-[18px] uppercase mb-4 md:mb-6">&nbsp;</h3>
          <p class="text-[14px] md:text-[16px] lg:text-[18px] font-medium leading-relaxed">
            info@medalliance-group.ru<br />
            @med_alliance_group
          </p>
        </div>
        <div>
          <h3 class="font-bold text-[16px] md:text-[18px] uppercase mb-4 md:mb-6">&nbsp;</h3>
          <p class="text-[14px] md:text-[16px] lg:text-[18px] font-medium leading-relaxed">
            109544 г. Москва, Рабочая ул., 93 строение 1, офис 250
          </p>
        </div>
      </div>
    </div>
  </footer>
</template>
