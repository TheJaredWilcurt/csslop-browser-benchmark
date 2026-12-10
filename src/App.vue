<template>
  <div class="app-wrapper">
    <header class="app-header">
      <h1>{{ APP_NAME }}</h1>
    </header>

    <main>
      <ControlPanel />
      <BenchMark />
    </main>
  </div>
</template>

<script>
import { APP_NAME } from '@/helpers/constants.js';

import ControlPanel from '@/components/ControlPanel.vue';
import BenchMark from '@/views/BenchMark.vue';

export default {
  name: 'App',
  components: {
    BenchMark,
    ControlPanel
  },
  constants: {
    APP_NAME
  }
};
</script>

<style>
.app-wrapper {
  background: var(--bg-lighter);
  max-width: 900px;
  margin: 0px auto;
  padding-top: 2rem;
}
.app-header {
  text-align: center;
  h1 {
    margin: 0px;
  }
}
</style>
