<template>
  <div class="versions-select">
    <label for="csslop-version-picker">CSSLOP Version:</label>
    <span class="versions-select-picker-icon">
      <select
        id="csslop-version-picker"
        :disabled="running"
        :value="modelValue"
        @change="$emit('update:modelValue', $event.target.value)"
      >
        <option
          v-for="tag in allTags"
          :value="tag"
          :key="tag"
        >v{{ tag }}</option>
      </select>
      <img
        v-if="latestTag && loadingCSSLOP"
        alt="Loading"
        class="version-select-load-status"
        title="Loading"
        :src="'/csslop-browser-benchmark/icon-processing-green.png'"
      />
      <img
        v-else-if="latestTag"
        alt="Loaded"
        class="version-select-load-status"
        :title="'Loaded CSSLOP v' + modelValue"
        :src="'/csslop-browser-benchmark/icon-complete-green.png'"
      />
    </span>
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
    },
    running: {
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
      // v0.0.40 and below require dependencies that don't load over CDN
      for (let i = patchNumber; i > 40; i--) {
        allTags.push('0.0.' + i);
      }
      return allTags;
    }
  },
  created: async function () {
    await this.getLatestTag();
    const url = new URL(window.location);
    const version = url.searchParams.get('version');
    if (version && this.allTags.includes(version)) {
      this.$emit('update:modelValue', version);
    } else {
      this.$emit('update:modelValue', this.latestTag.replace('v', ''));
    }
  }
};
</script>

<style>
.versions-select {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 2rem;
  transition: 2s ease all;
  label {
    font-weight: bold;
  }
  select {
    background: var(--bg);
    color: var(--text);
    border: 0px;
    border-radius: 50px;
    padding: 2px 10px;
  }
}
.versions-select-picker-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}
.version-select-load-status {
  max-height: 30px;
}
@media (width < 320px) {
  .versions-select {
    justify-content: center;
    flex-wrap: wrap;
  }
}
</style>
