<template>
  <div class="control-panel">
    <VersionsSelect
      :modelValue="csslopVersion"
      :loadingCSSLOP="loadingCSSLOP"
      :running="running"
      @update:modelValue="$emit('update:csslopVersion', $event)"
    />
    <button
      :disabled="!selectedCount || running"
      @click="$emit('run')"
    >
      Run benchmark on {{ selectedCount }} files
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
  props: {
    csslopVersion: {
      type: String,
      default: undefined
    },
    loadingCSSLOP: {
      type: Boolean,
      default: false
    },
    running: {
      type: Boolean,
      default: false
    },
    selectedCount: {
      type: Number,
      default: undefined
    }
  },
  emits: [
    'run',
    'update:csslopVersion'
  ]
};
</script>

<style>
.control-panel {
  display: flex;
  align-items: center;
  justify-content: space-around;
  flex-wrap: wrap;
  padding: 2rem 0rem;
  button {
    margin: 0px 5px 2rem;
  }
}
</style>
