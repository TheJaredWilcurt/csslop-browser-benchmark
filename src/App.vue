<template>
  <div class="app-wrapper">
    <AppHeader />
    <main>
      <ControlPanel
        :csslopVersion="csslopVersion"
        :loadingCSSLOP="loadingCSSLOP"
        :selectedCount="selectedCount"
        @run="run"
        @update:csslopVersion="csslopVersion = $event"
      />
      <BenchMark
        :csslopVersion="csslopVersion"
        @loadingCSSLOP="loadingCSSLOP = $event"
        @selectedCount="selectedCount = $event"
        ref="benchmark"
      />
    </main>
  </div>
</template>

<script>
import AppHeader from '@/components/AppHeader.vue';
import ControlPanel from '@/components/ControlPanel.vue';
import BenchMark from '@/views/BenchMark.vue';

export default {
  name: 'App',
  components: {
    AppHeader,
    BenchMark,
    ControlPanel
  },
  data: function () {
    return {
      csslopVersion: '',
      loadingCSSLOP: false,
      selectedCount: 0
    };
  },
  methods: {
    run: function () {
      this.$refs.benchmark.run();
    }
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
</style>
