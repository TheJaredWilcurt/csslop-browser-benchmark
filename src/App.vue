<template>
  <div class="app-wrapper">
    <AppHeader />
    <main>
      <AppStatement />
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
import AppStatement from '@/components/AppStatement.vue';
import ControlPanel from '@/components/ControlPanel.vue';
import BenchMark from '@/views/BenchMark.vue';

export default {
  name: 'App',
  components: {
    AppFooter,
    AppHeader,
    AppStatement,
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
  transition: 2s ease all;
}
@media (width < 700px) {
  .app-wrapper {
    padding-bottom: 5rem;
  }
}
@media (width < 650px) {
  .app-wrapper {
    margin: 10rem auto;
  }
}
@media (width < 380px) {
  .app-wrapper {
    margin: 5rem auto;
  }
}
@media (width < 230px) {
  .app-wrapper {
    margin: 2.5rem auto;
    padding-bottom: 4rem;
  }
}
</style>
