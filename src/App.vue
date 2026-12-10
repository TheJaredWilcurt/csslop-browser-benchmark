<template>
  <header>
    <h1>{{ APP_NAME }}</h1>
  </header>

  <main>
    <BenchMark />
  </main>
</template>

<script>
import { APP_NAME } from '@/helpers/constants.js';

import BenchMark from '@/views/BenchMark.vue';

export default {
  name: 'App',
  components: {
    BenchMark
  },
  constants: {
    APP_NAME
  }
};
</script>
