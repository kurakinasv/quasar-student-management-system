<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated>
      <q-toolbar>
        <q-btn flat dense round icon="menu" aria-label="Menu" @click="toggleLeftDrawer" />

        <q-toolbar-title> Quasar App </q-toolbar-title>

        <div class="gt-xs">Quasar v{{ $q.version }}</div>
        <div v-if="auth.user" class="q-ml-md">{{ auth.user.name }}</div>
        <q-btn
          v-if="auth.isAuthenticated"
          class="q-ml-sm"
          flat
          icon="logout"
          :label="$q.screen.xs ? undefined : 'Выйти'"
          aria-label="Выйти"
          no-caps
          @click="onLogout"
        />
      </q-toolbar>
    </q-header>

    <q-drawer v-model="leftDrawerOpen" show-if-above bordered>
      <q-list>
        <q-item clickable to="/" exact>
          <q-item-section avatar>
            <q-icon name="home" />
          </q-item-section>

          <q-item-section>
            <q-item-label>Главная</q-item-label>
          </q-item-section>
        </q-item>

        <q-item clickable to="/students">
          <q-item-section avatar>
            <q-icon name="school" />
          </q-item-section>

          <q-item-section>
            <q-item-label>Студенты</q-item-label>
          </q-item-section>
        </q-item>

        <q-item clickable to="/books">
          <q-item-section avatar>
            <q-icon name="menu_book" />
          </q-item-section>

          <q-item-section>
            <q-item-label>Каталог книг</q-item-label>
          </q-item-section>
        </q-item>

        <q-item clickable to="/contacts">
          <q-item-section avatar>
            <q-icon name="contacts" />
          </q-item-section>

          <q-item-section>
            <q-item-label>Контакты</q-item-label>
          </q-item-section>
        </q-item>

        <q-item clickable to="/settings">
          <q-item-section avatar>
            <q-icon name="settings" />
          </q-item-section>

          <q-item-section>
            <q-item-label>Настройки</q-item-label>
          </q-item-section>
        </q-item>

        <q-item clickable to="/about">
          <q-item-section avatar>
            <q-icon name="info" />
          </q-item-section>

          <q-item-section>
            <q-item-label>О проекте</q-item-label>
          </q-item-section>
        </q-item>

        <q-separator />

        <q-item-label header> Essential Links </q-item-label>

        <EssentialLink v-for="link in linksList" :key="link.label" v-bind="link" />
      </q-list>
    </q-drawer>

    <q-page-container>
      <q-banner
        v-if="auth.isAuthenticated && store.error"
        :class="$q.dark.isActive ? 'bg-red-10 text-white' : 'bg-red-1 text-negative'"
        role="alert"
      >
        {{ store.error }}
        <template #action>
          <q-btn
            flat
            label="Обновить данные"
            no-caps
            :disable="store.busy"
            @click="store.loadStudents()"
          />
        </template>
      </q-banner>

      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { useRouter } from 'vue-router';
import EssentialLink, { type EssentialLinkProps } from '@/components/EssentialLink.vue';
import { useAuthStore } from '@/stores/auth';
import { useStudentsStore } from '@/stores/students';

const router = useRouter();
const auth = useAuthStore();
const store = useStudentsStore();

const linksList: EssentialLinkProps[] = [
  {
    label: 'Docs',
    caption: 'quasar.dev',
    icon: 'school',
    link: 'https://quasar.dev',
  },
  {
    label: 'GitHub',
    caption: 'github.com/quasarframework',
    icon: 'code',
    link: 'https://github.com/quasarframework',
  },
  {
    label: 'Discord Chat Channel',
    caption: 'chat.quasar.dev',
    icon: 'chat',
    link: 'https://chat.quasar.dev',
  },
  {
    label: 'Forum',
    caption: 'forum.quasar.dev',
    icon: 'record_voice_over',
    link: 'https://forum.quasar.dev',
  },
  {
    label: 'Twitter',
    caption: '@quasarframework',
    icon: 'rss_feed',
    link: 'https://twitter.quasar.dev',
  },
  {
    label: 'Facebook',
    caption: '@QuasarFramework',
    icon: 'public',
    link: 'https://facebook.quasar.dev',
  },
  {
    label: 'Quasar Awesome',
    caption: 'Community Quasar projects',
    icon: 'favorite',
    link: 'https://awesome.quasar.dev',
  },
];

const leftDrawerOpen = ref(false);

function toggleLeftDrawer() {
  leftDrawerOpen.value = !leftDrawerOpen.value;
}

function onLogout() {
  auth.logout();
  void router.push({ name: 'login' });
}

// До входа список не запрашиваем: он нужен только защищённым страницам
watch(
  () => auth.isAuthenticated,
  (isAuthenticated) => {
    if (isAuthenticated) void store.loadStudents();
  },
  { immediate: true },
);
</script>
