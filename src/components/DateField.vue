<template>
  <q-input
    v-model="value"
    :label="label"
    outlined
    mask="####-##-##"
    hint="ГГГГ-ММ-ДД"
    :disable="disable"
    lazy-rules
    :rules="[...rules, (val) => isValidDay(val) || 'Такой даты нет, формат ГГГГ-ММ-ДД']"
  >
    <template #append>
      <q-icon name="event" class="cursor-pointer">
        <q-popup-proxy cover transition-show="scale" transition-hide="scale">
          <q-date v-model="value" mask="YYYY-MM-DD">
            <div class="row justify-end">
              <q-btn v-close-popup flat color="primary" label="Закрыть" no-caps />
            </div>
          </q-date>
        </q-popup-proxy>
      </q-icon>
    </template>
  </q-input>
</template>

<script setup lang="ts">
import type { ValidationRule } from 'quasar';
import { isValidDay } from '@/utils/date';

/** ГГГГ-ММ-ДД */
const value = defineModel<string>({ required: true });

defineProps<{
  label: string;
  rules: ValidationRule[];
  disable: boolean;
}>();
</script>
