<template>
  <div class="app-wrapper">
    <AppHeader />
    <main>
      <ControlPanel
        :csslopVersion="csslopVersion"
        :loadingCSSLOP="loadingCSSLOP"
        :running="running"
        :selectedCount="selectedCount"
        @run="run"
        @update:csslopVersion="csslopVersion = $event"
      />
      <BenchMark
        :csslopVersion="csslopVersion"
        @loadingCSSLOP="loadingCSSLOP = $event"
        @running="running = $event"
        @selectedCount="selectedCount = $event"
        ref="benchmark"
      />
    </main>
    <AppFooter />
  </div>
</template>

<script>
import { setScrollInDOM } from '@/helpers/setScrollInDOM.js';

import AppFooter from '@/components/AppFooter.vue';
import AppHeader from '@/components/AppHeader.vue';
import ControlPanel from '@/components/ControlPanel.vue';
import BenchMark from '@/views/BenchMark.vue';

export default {
  name: 'App',
  components: {
    AppFooter,
    AppHeader,
    BenchMark,
    ControlPanel
  },
  data: function () {
    return {
      csslopVersion: '',
      loadingCSSLOP: false,
      running: false,
      selectedCount: 0
    };
  },
  methods: {
    run: function () {
      this.$refs.benchmark.run();
    }
  },
  created: function () {
    setScrollInDOM();
  }
};
</script>

<style>
.app-wrapper {
  background: var(--bg-lighter);
  max-width: 900px;
  border: 10px solid var(--bg);
  border-radius: 600px;
  corner-shape: superellipse(1.15) superellipse(1.15) round round;
  margin: 15rem auto;
  padding-top: 5rem;
  padding-bottom: 10rem;
}
</style>
