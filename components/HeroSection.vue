<script setup lang="ts"></script>

<template>
  <section
    class="w-full py-2 md:py-4 lg:py-6 xl:py-8 px-4 md:px-6 lg:px-8"
    role="banner"
    aria-labelledby="hero-title"
  >
    <div
      class="mx-auto relative overflow-hidden rounded-[20px] md:rounded-[28px] h-[350px] sm:h-[400px] md:h-[500px] lg:h-[550px] xl:h-[600px] bg-[#82A4DB] hero-banner"
      style="max-width: 1406.77px"
      role="img"
      aria-label="Баннер Tropian Tech - Инновационные медицинские троакары"
    >
      <!-- Animated Background Mask -->
      <div class="absolute inset-0 z-0 hero-background" aria-hidden="true">
        <img
          src="/images/hero-mask.svg"
          alt=""
          class="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      <!-- Gradient Overlay Animation -->
      <div
        class="absolute inset-0 z-[1] hero-gradient"
        aria-hidden="true"
      ></div>

      <!-- Content -->
      <div
        class="relative z-10 h-full flex flex-col justify-center px-4 md:px-6 lg:px-8"
      >
        <div class="max-w-full md:max-w-[700px]">
          <h1
            id="hero-title"
            class="font-bold text-[36px] sm:text-[48px] md:text-[60px] lg:text-[80px] xl:text-[117px] leading-[0.98] text-white uppercase mb-4 md:mb-8 hero-title"
            aria-describedby="hero-subtitle"
          >
            TROPIAN<br />TECH
          </h1>
          <p
            id="hero-subtitle"
            class="font-medium text-[16px] sm:text-[18px] md:text-[20px] lg:text-[24px] xl:text-[29px] text-white leading-tight hero-subtitle"
            aria-label="С заботой о враче и пациенте"
          >
            С заботой о враче и пациенте!
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-banner {
  position: relative;
}

.hero-background {
  animation: subtleZoom 20s ease-in-out infinite alternate;
  will-change: transform;
}

@keyframes subtleZoom {
  0% {
    transform: scale(1);
  }
  100% {
    transform: scale(1.05);
  }
}

.hero-gradient {
  background: linear-gradient(
    135deg,
    rgba(130, 164, 219, 0.1) 0%,
    rgba(130, 164, 219, 0) 50%,
    rgba(130, 164, 219, 0.1) 100%
  );
  animation: gradientShift 8s ease-in-out infinite;
  will-change: transform, opacity;
}

@keyframes gradientShift {
  0%,
  100% {
    opacity: 0.3;
    transform: translateX(0);
  }
  50% {
    opacity: 0.5;
    transform: translateX(20px);
  }
}

.hero-title {
  opacity: 1;
  transform: translateY(0);
  text-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
  animation: fadeInUp 0.8s ease-out;
}

.hero-subtitle {
  opacity: 1;
  transform: translateY(0);
  animation: fadeInUp 0.8s ease-out 0.2s both;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
