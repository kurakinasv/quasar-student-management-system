<template>
  <q-page padding class="q-pb-xl">
    <ProfileCard
      class="q-mb-md"
      name="Светлана Куракина"
      specialty="Frontend-разработчик"
      email="info@example.com"
      :skills="['Vue', 'TypeScript', 'Quasar']"
    />

    <q-list bordered separator>
      <q-item clickable tag="a" href="mailto:info@example.com">
        <q-item-section avatar>
          <q-icon name="email" color="primary" />
        </q-item-section>

        <q-item-section>
          <q-item-label>info@example.com</q-item-label>
          <q-item-label caption>Почта</q-item-label>
        </q-item-section>
      </q-item>

      <q-item clickable tag="a" href="tel:+79000000000">
        <q-item-section avatar>
          <q-icon name="phone" color="primary" />
        </q-item-section>

        <q-item-section>
          <q-item-label>+7 (900) 000-00-00</q-item-label>
          <q-item-label caption>Телефон</q-item-label>
        </q-item-section>
      </q-item>
    </q-list>

    <SignupForm class="q-mt-lg" />

    <CourseGrid class="q-mt-lg" />
  </q-page>
</template>

<script setup lang="ts">
import ProfileCard from '@/components/ProfileCard.vue';
import SignupForm from '@/components/SignupForm.vue';
import CourseGrid from '@/components/CourseGrid.vue';
</script>
