<template>
  <div :style="accordionContainer">
    <div
      :aria-hidden="!show"
      :inert="!show"
      style="grid-row: 1 / span 2; overflow: hidden"
    >
      <slot />
    </div>
  </div>
</template>

<script>
export default {
  name: 'AccordionContainer',
  props: {
    durationMs: {
      type: Number,
      default: 750
    },
    show: {
      type: Boolean,
      default: true
    },
    timingFunction: {
      type: String,
      default: 'ease'
    }
  },
  computed: {
    accordionContainer: function () {
      let frames = '1';
      if (!this.show) {
        frames = '0';
      }
      return [
        'display: grid',
        'grid-template-rows: ' + frames + 'fr',
        'transition-property: grid-template-rows',
        'transition-duration: ' + this.durationMs + 'ms',
        'transition-timing-function: ' + this.timingFunction
      ].join(';');
    }
  }
};
</script>
