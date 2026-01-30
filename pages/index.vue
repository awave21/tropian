<script setup lang="ts">
import { ref } from "vue";

const activeSection = ref("О ТРОАКАРЕ");

const onNavSelect = (label: string) => {
  activeSection.value = label;
};
</script>

<template>
  <div class="min-h-screen bg-white">
    <MainHeader />
    <HeroSection />

    <!-- Переключатель вкладок — сразу под баннером -->
    <section class="w-full" aria-label="Переключение разделов">
      <NavigationSection
        :active-section="activeSection"
        @select="onNavSelect"
      />
    </section>

    <!-- Таб «О ТРОАКАРЕ»: о продукте + преимущества + особенности + футер -->
    <template v-if="activeSection === 'О ТРОАКАРЕ'">
      <AboutSection />
      <div class="relative">
        <BenefitsGrid />
        <FiltrationSection />
        <FeaturesSection />
        <FooterSection />
      </div>
    </template>

    <!-- Таб «ХАРАКТЕРИСТИКИ»: блок характеристик + футер -->
    <template v-if="activeSection === 'ХАРАКТЕРИСТИКИ'">
      <CharacteristicsSection />
      <FooterSection />
    </template>

    <!-- Таб «СИСТЕМА ФИЛЬТРАЦИИ»: только блок фильтрации + футер -->
    <template v-if="activeSection === 'СИСТЕМА ФИЛЬТРАЦИИ'">
      <FiltrationSection />
      <FooterSection />
    </template>
  </div>
</template>

<style>
/* Any global adjustments for the landing page */
body {
  margin: 0;
  padding: 0;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
</style>
