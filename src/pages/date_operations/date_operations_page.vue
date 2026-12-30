<template>
  <section class="flex-column gap-4">
    <div>
      <h1>Date operations</h1>
      <p>Format dates using the supported date and time tokens.</p>
    </div>

    <div class="flex-column gap-2">
      <h2>Format dates</h2>
      <div class="table-container">
        <table>
          <thead>
            <tr>
              <th scope="col">Date</th>
              <th scope="col">Format</th>
              <th scope="col">Formatted result</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="example in examples" :key="example.format">
              <td>{{ date }}</td>
              <td><code>{{ example.format }}</code></td>
              <td>{{ example.result }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="flex-column gap-2">
      <h2>Parse dates</h2>
      <div class="table-container">
        <table>
          <thead>
            <tr>
              <th scope="col">Input string</th>
              <th scope="col">Format</th>
              <th scope="col">Parsed result</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="example in parseExamples" :key="`${example.dateString}-${example.format}`">
              <td><code>{{ example.dateString }}</code></td>
              <td><code>{{ example.format }}</code></td>
              <td>{{ example.result }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>

<script setup>
import { formatDate } from '@/shared/utils/date/format.js';
import { parseDate } from '@/shared/utils/date/parse.js';

const date = new Date();
const formats = ['d.M.yy', 'dd.MM.yyyy', 'dd.MM.yyyy HH:mm:ss', 'dd.MMM.yyyy HH:mm:ss', 'dd MMMM yyyy г.'];
const examples = formats.map((format) => ({
  format,
  result: formatDate(date, format),
}));

const parseExamplesData = [
  { dateString: '5.3.24', format: 'd.M.yy' },
  { dateString: '09.03.2024 14:05:06', format: 'dd.MM.yyyy HH:mm:ss' },
  { dateString: '09 февр. 2024 14:05:06', format: 'dd MMM yyyy HH:mm:ss' },
  { dateString: '09 март 2024 г.', format: "dd MMMM yyyy 'г.'" },
];
const parseExamples = parseExamplesData.map(({ dateString, format }) => {
  const parsedDate = parseDate(dateString, format);
  return {
    dateString,
    format,
    result: Number.isNaN(parsedDate.getTime()) ? 'Invalid date' : formatDate(parsedDate, 'dd.MM.yyyy HH:mm:ss'),
  };
});
</script>

<style scoped>
.table-container {
  overflow-x: auto;
  border-radius: var(--ui-border-radius-default);
  background-color: var(--color-grey-50);
  color: var(--color-white);
}

table {
  width: 100%;
  min-width: 36rem;
  border-collapse: collapse;
  text-align: left;
}

th,
td {
  padding: 0.75rem 1rem;
  border-bottom: 1px solid rgb(255 255 255 / 20%);
}

th {
  color: var(--color-grey-10);
}

tbody tr:last-child td {
  border-bottom: 0;
}
</style>
