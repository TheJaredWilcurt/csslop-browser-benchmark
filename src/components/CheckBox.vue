<template>
  <img
    :alt="alt"
    class="checkbox"
    :class="{ 'checkbox-disabled': disabled }"
    :src="icon"
    role="button"
    tabindex="0"
    @click.stop="toggle"
    @keyup.enter.stop="toggle"
    @keydown.space.prevent.stop="toggle"
  />
</template>

<script>
export default {
  name: 'CheckBox',
  props: {
    disabled: {
      type: Boolean,
      default: false
    },
    indeterminate: {
      type: Boolean,
      default: false
    },
    modelValue: {
      type: Boolean,
      default: false
    }
  },
  emits: [
    'update:modelValue'
  ],
  methods: {
    toggle: function () {
      if (!this.disabled) {
        this.$emit('update:modelValue', !this.modelValue);
      }
    }
  },
  computed: {
    alt: function () {
      let alt = 'unchecked';
      if (this.indeterminate) {
        alt = 'Partially checked';
      }
      if (this.modelValue) {
        alt = 'checked';
      }
      if (this.disabled) {
        alt = alt + ' (disabled)';
      }
      return alt;
    },
    icon: function () {
      let icon = 'box';
      if (this.indeterminate) {
        icon = 'dash';
      }
      if (this.modelValue) {
        icon = 'complete';
      }
      return '/csslop-browser-benchmark/icon-' + icon + '.png';
    }
  }
};
</script>

<style>
.checkbox {
  height: 30px;
}
.checkbox-disabled {
  filter: grayscale(1) brightness(10);
  opacity: 0.3;
}
</style>
