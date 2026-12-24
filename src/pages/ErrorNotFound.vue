<template>
  <div class="fullscreen bg-primary text-white text-center q-pa-md flex flex-center">
    <div>
      <div class="code">404</div>

      <div class="text-h4">Страница не найдена</div>

      <q-btn
        class="q-mt-xl"
        color="white"
        text-color="black"
        unelevated
        to="/"
        label="На главную"
        no-caps
      />
    </div>
  </div>
</template>

<style scoped>
.code {
  font-size: min(30vh, 40vw);
}
</style>
