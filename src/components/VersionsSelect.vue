<template>
  <DoxenDropdown
    :modelValue="modelValue"
    label="CSSLOP Version"
    :options="options"
    @update:model-value="$emit('update:modelValue', $event)"
  />
</template>

<script>
import { DoxenDropdown } from 'vue-doxen';

export default {
  name: 'VersionsSelect',
  components: {
    DoxenDropdown
  },
  props: {
    modelValue: {
      type: String,
      default: undefined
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
      let allTags = [];
      for (let i = patchNumber; i > 0; i--) {
        allTags.push('0.0.' + i);
      }
      return allTags;
    },
    options: function () {
      return this.allTags.map((tag) => {
        return {
          name: 'v' + tag,
          value: tag
        };
      });
    }
  },
  created: async function () {
    await this.getLatestTag();
    this.$emit('update:modelValue', this.latestTag.replace('v', ''));
  }
};
</script>
