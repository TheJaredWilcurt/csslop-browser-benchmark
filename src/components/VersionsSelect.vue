<template>
  <div class="versions-select">
    <label for="csslop-version-picker">CSSLOP Version:</label>
    <select
      id="csslop-version-picker"
      :value="modelValue"
      @change="$emit('update:modelValue', $event.target.value)"
    >
      <option
        v-for="tag in allTags"
        :value="tag"
        :key="tag"
      >v{{ tag }}</option>
    </select>
    <span v-if="latestTag && loadingCSSLOP" title="Loading">⏳️</span>
    <span v-else-if="latestTag" title="Loaded">✔️</span>
  </div>
</template>

<script>
export default {
  name: 'VersionsSelect',
  props: {
    modelValue: {
      type: String,
      default: undefined
    },
    loadingCSSLOP: {
      type: Boolean,
      default: false
    }
  },
  emits: ['update:modelValue'],
  data: function () {
    return {
      latestTag: ''
    };
  },
  methods: {
    getLatestTag: async function () {
      const url = 'https://api.github.com/repos/TheJaredWilcurt/csslop/tags?per_page=1';

      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error('Response status: ' + response.status);
        }

        const results = await response.json();
        const name = results?.[0]?.name;
        if (typeof(name) === 'string' && name.length) {
          this.latestTag = name;
        }
      } catch (error) {
        console.error(error.message);
      }
    }
  },
  computed: {
    allTags: function () {
      // 'v0.0.77' -> '0.0.77'
      const normalizedTag = this.latestTag.replace('v', '');
      // '0.0.77' -> '77'
      const patchValue = normalizedTag.replace('0.0.', '');
      // '77' -> 77
      const patchNumber = parseInt(patchValue);
      // ['0.0.77', '0.0.76', '0.0.75', ...]
      let allTags = [];
      for (let i = patchNumber; i > 0; i--) {
        allTags.push('0.0.' + i);
      }
      return allTags;
    }
  },
  created: async function () {
    await this.getLatestTag();
    this.$emit('update:modelValue', this.latestTag.replace('v', ''));
  }
};
</script>

<style>
.versions-select {
  display: flex;
  align-items: center;
  gap: 1rem;
}
</style>
