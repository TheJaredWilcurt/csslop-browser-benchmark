<template>
  <div class="control-panel">
    <VersionsSelect v-model="csslopVersion" />
    <button @click="run">
      Run all
    </button>
  </div>
</template>

<script>
import VersionsSelect from '@/components/VersionsSelect.vue';

export default {
  name: 'ControlPanel',
  components: {
    VersionsSelect
  },
  data: function () {
    return {
      csslopVersion: ''
    };
  },
  methods: {
    run: function () {
      console.log('RUN');
    }
  }
};
</script>

<style>
.control-panel {
  display: flex;
  align-items: center;
  justify-content: space-around;
  padding: 2rem 0rem;
}
</style>
