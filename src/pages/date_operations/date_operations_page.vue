<template>
  <section class="flex-column gap-4">
    <div>
      <h1>Date operations</h1>
      <p>Format dates using the supported date and time tokens.</p>
    </div>

    <p>Date: {{ date }}</p>

    <div class="flex-column gap-2">
      <div v-for="example in examples" :key="example.format">
        <code>{{ example.format }}</code>
        <span>: {{ example.result }}</span>
      </div>
    </div>
  </section>
</template>

<script setup>
import { formatDate } from '@/shared/utils/date/format.js';

const date = new Date();
const formats = ['d.M.yy', 'dd.MM.yyyy', 'dd.MM.yyyy HH:mm:ss', 'dd.MMM.yyyy HH:mm:ss', 'dd MMMM yyyy г.'];
const examples = formats.map((format) => ({
  format,
  result: formatDate(date, format),
}));
</script>
