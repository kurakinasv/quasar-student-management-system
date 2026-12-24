<template>
  <q-card class="profile-card">
    <q-card-section>
      <div class="text-h6">{{ name }}</div>
      <div class="text-subtitle2 text-grey-7">{{ specialty }}</div>
    </q-card-section>

    <q-card-section class="q-pt-none">
      <q-chip
        v-for="skill in skills"
        :key="skill"
        dense
        color="primary"
        text-color="white"
        :label="skill"
      />
    </q-card-section>

    <q-separator />

    <q-card-actions>
      <q-btn
        unelevated
        no-caps
        :color="subscribed ? 'positive' : 'primary'"
        :icon="subscribed ? 'check' : 'person_add'"
        :label="subscribed ? 'Вы подписаны' : 'Подписаться'"
        @click="subscribed = !subscribed"
      />
      <q-btn flat no-caps color="primary" icon="chat" label="Написать" :href="`mailto:${email}`" />
    </q-card-actions>
  </q-card>
</template>

<script setup lang="ts">
import { ref } from 'vue';

defineProps<{
  name: string;
  specialty: string;
  email: string;
  skills: string[];
}>();

const subscribed = ref(false);
</script>

<style scoped>
.profile-card {
  max-width: 360px;
}
</style>
