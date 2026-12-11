<template>
  <div class="benchmark-results">
    <strong>Total Processing Time:</strong>
    {{ totalTime / 1000 }}s
    <em>({{ percentDone }}% done)</em>
  </div>
  <div class="benchmark">
    <table>
      <thead>
        <tr>
          <th title="Toggle all">
            <input
              v-model="all"
              :indeterminate="indeterminate"
              type="checkbox"
              aria-label="Select/Unselect all table rows"
              @input="setAllChecked"
            />
          </th>
          <th>Library</th>
          <th style="font-size: 12px;">Version</th>
          <th>Size</th>
          <th>Minified</th>
          <th>Status</th>
          <th>Duration</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(library, libraryIndex) in libraries"
          :id="library.fileName.toLowerCase().replaceAll('.', '-')"
          @click="libraries[libraryIndex].selected = !libraries[libraryIndex].selected"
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
          <td style="font-size: 12px;text-align: center;">{{ library.version }}</td>
          <td align="right">{{ (Math.round(library.size / 1024 * 100) / 100).toLocaleString() }}KB</td>
          <td align="right">{{ (Math.round(library.output / 1024 * 100) / 100).toLocaleString() }}KB</td>
          <td
            align="center"
            style="font-size: 0px;"
            :key="library.status"
          >
            <img
              v-if="library.status"
              :alt="library.status"
              :src="'/csslop-browser-benchmark/icon-' + library.status.toLowerCase() + '.png'"
              :title="library.status"
            />
          </td>
          <td align="center">{{ library.duration.toLocaleString() }}ms</td>
        </tr>
      </tbody>
    </table>
  </div>
  <div
    id="benchmark-results"
    class="benchmark-results benchmark-bottom"
  >
    <strong>Total Processing Time:</strong>
    {{ totalTime / 1000 }}s
    <em>({{ percentDone }}% done)</em>
  </div>
  <PastRuns ref="pastRuns" />
</template>

<script>
import realWorldLibraries from 'real-world-css-libraries/metadata.json' with { type: 'json' };

import { flushPromises } from '@/helpers/flushPromises.js';

import PastRuns from '@/components/PastRuns.vue';

const DOWNLOADING = 'Downloading';
const PROCESSING = 'Processing';
const COMPLETE = 'Complete';

export default {
  name: 'BenchMark',
  components: {
    PastRuns
  },
  props: {
    csslopVersion: {
      type: String,
      default: undefined
    }
  },
  emits: [
    'loadingCSSLOP',
    'running',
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
    getCsslop: async function () {
      const version = this.csslopVersion;
      if (!version) {
        return;
      }
      this.$emit('loadingCSSLOP', true);
      return import(
        /* @vite-ignore */
        'https://unpkg.com/@thejaredwilcurt/csslop@' + version + '/index.js'
      )
        .then(({ minifyCSS }) => {
          this.csslop = minifyCSS;
        })
        .catch((error) => {
          console.log(error);
        })
        .finally(() => {
          this.$emit('loadingCSSLOP', false);
        });
    },
    run: async function () {
      this.$emit('running', true);
      if (typeof(this.csslop) !== 'function') {
        await this.getCsslop();
      }
      // Clear existing status before running
      for (let index = 0; index < this.libraries.length; index++) {
        const library = this.libraries[index];
        if (library.selected) {
          this.libraries[index].status = '';
          this.libraries[index].duration = 0;
          this.libraries[index].key++;
        }
      }

      for (let index = 0; index < this.libraries.length; index++) {
        const library = this.libraries[index];
        const id = library.fileName.toLowerCase().replaceAll('.', '-');
        document.getElementById(id).scrollIntoView({
          behavior: 'smooth',
          block: 'center',
          inline: 'nearest'
        });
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
      this.$emit('running', false);
      this.$refs.pastRuns.addRun(this.totalTime, this.selectedLibraries, this.csslopVersion);
      document.getElementById('github-logo').scrollIntoView({
        behavior: 'smooth',
        block: 'center',
        inline: 'nearest'
      });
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
    },
    percentDone: function () {
      const done = this.selectedLibraries
        .filter((library) => {
          return library.status === COMPLETE;
        })
        .length;
      if (done === this.selectedCount) {
        return 100;
      }
      return Math.round((done / this.selectedCount) * 1000) / 10;
    }
  },
  watch: {
    csslopVersion: function () {
      this.getCsslop();
    },
    selectedCount: function (amount) {
      this.$emit('selectedCount', amount);
    }
  },
  created: function () {
    this.initializeLibraries();
    this.getCsslop();
  }
};
</script>

<style>
.benchmark-results {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin: 1.5rem 0rem 3.5rem;
  color: var(--red-text);
  font-family: Melting Dessert, Lato, sans-serif;
  font-size: 40px;
  text-align: center;
  strong {
    color: var(--green);
  }
  em {
    margin-bottom: 5px;
    font-family: Lato, sans-serif;
    font-size: 22px;
    font-style: normal;
  }
  &.benchmark-bottom {
    position: sticky;
    bottom: 10px;
    width: fit-content;
    background: var(--bg);
    border-radius: 60px;
    margin: 15rem auto;
    padding: 10px 25px;
    transition: 0.5s ease transform;
  }
}
html[data-showresults="true"] .benchmark-results.benchmark-bottom {
  transform: translateY(0px);
}
html[data-showresults="false"] .benchmark-results.benchmark-bottom {
  transform: translateY(85px);
}

.benchmark {
  display: flex;
  align-items: center;
  justify-content: center;
  table {
    position: relative;
    width: 100%;
    max-width: 800px;
    border-collapse: collapse;
  }
  thead th {
    position: sticky;
    top: 0px;
    background: var(--bg);
    height: 30px;
  }
  tr:hover {
    background: #FFF2;
  }
  td,
  img {
    height: 30px;
    margin: 0px;
    padding: 0px;
  }
}
</style>
