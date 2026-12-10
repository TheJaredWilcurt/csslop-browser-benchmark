<template>
  <div>
    Total processing time: {{ totalTime / 1000 }}s
  </div>
  <div class="benchmark">
    <table>
      <thead>
        <tr>
          <th>
            <input
              v-model="all"
              :indeterminate="indeterminate"
              type="checkbox"
              aria-label="Select/Unselect all table rows"
              @input="setAllChecked"
            />
          </th>
          <th>Library</th>
          <th>Version</th>
          <th>Size</th>
          <th>Minified</th>
          <th>Status</th>
          <th>Duration</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(library, libraryIndex) in libraries"
          :key="library.fileName"
        >
          <td align="center">
            <input
              v-model="libraries[libraryIndex].selected"
              :aria-label="'Toggle running ' + library.name"
              type="checkbox"
            />
          </td>
          <td>{{ library.name }}</td>
          <td align="center">{{ library.version }}</td>
          <td align="right">{{ (Math.round(library.size / 1024 * 100) / 100).toLocaleString() }}KB</td>
          <td align="right">{{ (Math.round(library.output / 1024 * 100) / 100).toLocaleString() }}KB</td>
          <td
            align="center"
            :key="library.status"
          >
            <span :title="library.status">
              <template v-if="library.status === DOWNLOADING">⬇️</template>
              <template v-if="library.status === PROCESSING">🏃‍➡️</template>
              <template v-if="library.status === COMPLETE">✔️</template>
            </span>
          </td>
          <td align="center">{{ library.duration.toLocaleString() }}ms</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import realWorldLibraries from 'real-world-css-libraries/metadata.json' with { type: 'json' };

import { flushPromises } from '@/helpers/flushPromises.js';

const DOWNLOADING = 'Downloading';
const PROCESSING = 'Processing';
const COMPLETE = 'Complete';

export default {
  name: 'BenchMark',
  props: {
    csslopVersion: {
      type: String,
      default: undefined
    }
  },
  emits: [
    'loadingCSSLOP',
    'selectedCount'
  ],
  constants: {
    DOWNLOADING,
    PROCESSING,
    COMPLETE
  },
  data: function () {
    return {
      all: true,
      libraries: [],
      loadingCSSLOP: false,
      csslop: undefined
    };
  },
  methods: {
    initializeLibraries: function () {
      this.libraries = realWorldLibraries.map((library) => {
        return {
          key: 1,
          selected: true,
          fileName: library.fileName,
          name: library.name,
          version: library.version,
          size: library.size,
          output: 0,
          status: '',
          duration: 0
        };
      });
    },
    setAllChecked: function () {
      this.libraries.forEach((library) => {
        library.selected = !this.all;
      });
    },
    getLibrary: async function (fileName) {
      const url = '/csslop-browser-benchmark/real/' + fileName;
      let libraryCSS;

      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error('Response status: ' + response.status);
        }

        libraryCSS = await response.text();
      } catch (error) {
        console.error(error.message);
      }
      return libraryCSS;
    },
    updateStatus: async function (index, status) {
      this.libraries[index].status = status;
      this.libraries[index].key++;
      await this.$forceUpdate();
      await flushPromises();
      await this.$nextTick();
      await flushPromises();
    },
    run: async function () {
      // Clear existing status before running
      for (let index = 0; index < this.libraries.length; index++) {
        const library = this.libraries[index];
        if (library.selected) {
          this.libraries[index].status = status;
          this.libraries[index].key++;
        }
      }

      for (let index = 0; index < this.libraries.length; index++) {
        const library = this.libraries[index];
        if (library.selected) {
          await this.updateStatus(index, DOWNLOADING);
          const libraryCSS = await this.getLibrary(library.fileName);
          await this.updateStatus(index, PROCESSING);
          const start = Date.now();
          const css = await this.csslop(libraryCSS);
          library.duration = Date.now() - start;
          library.output = css.length;
          await this.updateStatus(index, COMPLETE);
        }
      }
    }
  },
  computed: {
    indeterminate: function () {
      const someRowsSelected = this.libraries.some((library) => {
        return library.selected;
      });
      const someRowsUnselected = this.libraries.some((library) => {
        return !library.selected;
      });
      return someRowsSelected && someRowsUnselected;
    },
    selectedLibraries: function () {
      return this.libraries
        .filter((library) => {
          return library.selected;
        });
    },
    selectedCount: function () {
      return this.selectedLibraries.length;
    },
    totalTime: function () {
      let total = 0;
      this.libraries.forEach((library) => {
        total = total + library.duration;
      });
      return total;
    }
  },
  watch: {
    csslopVersion: function (version) {
      this.$emit('loadingCSSLOP', true);
      import(
        /* @vite-ignore */
        'https://unpkg.com/@thejaredwilcurt/csslop@' + version + '/index.js'
      )
        .then(({ minifyCSS }) => {
          this.csslop = minifyCSS;
        })
        .finally(() => {
          this.$emit('loadingCSSLOP', false);
        });
    },
    selectedCount: function (amount) {
      this.$emit('selectedCount', amount);
    }
  },
  created: function () {
    this.initializeLibraries();
  }
};
</script>

<style>
.benchmark {
  display: flex;
  align-items: center;
  justify-content: center;
  padding-bottom: 10rem;
  table {
    width: 100%;
    max-width: 800px;
  }
}
</style>
