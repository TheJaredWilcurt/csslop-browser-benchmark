<template>
  <div class="past-runs">
    <h2>Past Runs</h2>
    <div v-if="!runs.length" style="text-align: center;">
      <p>No past runs.</p>
      <p>Click the <strong>"Run Benchmark"</strong> button at the top of the page.</p>
    </div>
    <div v-if="runs.length" class="past-runs-top">
      <div>
        <strong>Average:</strong>
        {{ average / 1000 }}s
      </div>

      <div>
        <strong>Fastest Run:</strong>
        {{ fastest / 1000 }}s
      </div>

      <div>
        <strong>Slowest Run:</strong>
        {{ slowest / 1000 }}s
      </div>

      <button @click="showFileNames = !showFileNames">
        Show {{ showFileNames ? 'Files Amount' : 'File Names' }}
      </button>
    </div>
    <table v-if="runs.length">
      <thead>
        <tr>
          <th>Date</th>
          <th>Time</th>
          <th>
            <span class="past-runs-very-short">
              v
            </span>
            <span class="past-runs-short">
              Vers
            </span>
            <span class="past-runs-long">
              CSSLOP
            </span>
          </th>
          <th>
            <span class="past-runs-long">
              Duration
            </span>
            <span class="past-runs-short">
              Time
            </span>
          </th>
          <th v-if="ladybirdVersion">
            <span class="past-runs-very-short">
              Ladybird
            </span>
            <span class="past-runs-short">
              LB
            </span>
            <span class="past-runs-long">
              Ladybird
            </span>
          </th>
          <th>
            <span class="past-runs-long">
              Minified Files
            </span>
            <span class="past-runs-short">
              Files
            </span>
          </th>
          <th>Delete</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(run, runIndex) in runs"
          :key="'run' + runIndex"
        >
          <td align="center">
            <span class="past-runs-long">
              {{ (new Date(run.timeStamp)).toLocaleDateString() }}
            </span>
            <span class="past-runs-short">
              {{ (new Date(run.timeStamp)).toLocaleString([], { dateStyle: 'short' }) }}
            </span>
          </td>
          <td align="center">
            <span class="past-runs-long">
              {{ (new Date(run.timeStamp)).toLocaleTimeString() }}
            </span>
            <span class="past-runs-short">
              {{ (new Date(run.timeStamp)).toLocaleString([], { timeStyle: 'short' }) }}
            </span>
          </td>
          <td align="center">
            <span class="past-runs-long">
              v{{ run.csslopVersion }}
            </span>
            <span class="past-runs-short">
              {{ run.csslopVersion.split('.')[2] }}
            </span>
          </td>
          <td align="center">
            <span class="past-runs-long">
              {{ (run.duration / 1000) }}s
            </span>
            <span class="past-runs-short">
              {{ Math.round(run.duration / 1000) }}s
            </span>
          </td>
          <td
            v-if="ladybirdVersion"
            v-html="run.ladybirdVersion.split('.').join('<wbr>.')"
            align="center"
          ></td>
          <td v-if="showFileNames">{{ run.libraries.map((name) => name.replace('.css', '')).join(', ') }}</td>
          <td v-else align="center">{{ run.libraries.length }}</td>
          <td style="font-size: 0px; text-align: center;">
            <span
              v-if="run.confirmDelete"
              class="past-runs-confirmation"
            >
              <span class="past-runs-very-short">
                <a
                  v-text="'Keep'"
                  href="#"
                  title="Keep this past run"
                  style="display:inline-block;font-size: 12px;margin-right:4px;"
                  @click.prevent="run.confirmDelete = false"
                ></a><a
                  v-text="'Delete'"
                  href="#"
                  title="Permanently delete this past run"
                  style="display:inline-block;font-size: 12px"
                  @click.prevent="deleteRun(runIndex)"
                ></a>
              </span>
              <span class="past-runs-long">
                <a
                  v-text="'Keep'"
                  class="past-runs-keep-text"
                  href="#"
                  title="Keep this past run"
                  @click.prevent="run.confirmDelete = false"
                ></a><a
                  v-text="'Delete'"
                  class="past-runs-delete-text"
                  href="#"
                  title="Permanently delete this past run"
                  @click.prevent="deleteRun(runIndex)"
                ></a>
              </span>
            </span>
            <span
              v-else
              class="past-runs-delete-icon-container"
            >
              <img
                alt="Delete this past run"
                class="past-runs-delete-icon"
                tabindex="0"
                role="button"
                :src="'/csslop-browser-benchmark/icon-x.png'"
                @click="run.confirmDelete = true"
                @keyup.enter="run.confirmDelete = true"
                @keydown.space.prevent="run.confirmDelete = true"
              />
            </span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
const KEY = 'CSSLOP_BENCHMARK_RUNS';

export default {
  name: 'PastRuns',
  data: function () {
    return {
      showFileNames: false,
      runs: []
    };
  },
  methods: {
    loadRuns: function () {
      try {
        const runsString = window.localStorage.getItem(KEY);
        if (runsString && typeof(runsString) === 'string') {
          const runs = JSON.parse(runsString);
          if (Array.isArray(runs)) {
            this.runs = runs
              // Filter out invalid runs/bad data
              .filter((run) => {
                return (
                  typeof(run) === 'object' &&
                  !Array.isArray(run) &&
                  run.csslopVersion &&
                  typeof(run.csslopVersion) === 'string' &&
                  run.timeStamp &&
                  run.duration &&
                  typeof(run.duration) === 'number' &&
                  run.libraries &&
                  Array.isArray(run.libraries) &&
                  run.libraries.every((library) => {
                    return library && typeof(library) === 'string';
                  })
                );
              })
              .map((run) => {
                // Remove extraneous data and apply Date format
                return {
                  confirmDelete: false,
                  csslopVersion: run.csslopVersion,
                  ladybirdVersion: run.ladybirdVersion || '',
                  timeStamp: new Date(run.timeStamp),
                  duration: run.duration,
                  libraries: run.libraries
                };
              });
          }
        }
      } catch (error) {
        console.error('Error loading past runs', error);
      }
    },
    saveRuns: function () {
      let runs = this.runs.map((run) => {
        return {
          csslopVersion: run.csslopVersion,
          ladybirdVersion: run.ladybirdVersion || '',
          timeStamp: run.timeStamp,
          duration: run.duration,
          libraries: run.libraries
        };
      });
      runs = JSON.stringify(runs);
      window.localStorage.setItem(KEY, runs);
    },
    addRun: function (totalTime, selectedLibraries, version) {
      this.runs.unshift({
        confirmDelete: false,
        csslopVersion: version,
        timeStamp: Date.now(),
        ladybirdVersion: this.ladybirdVersion,
        duration: totalTime,
        libraries: selectedLibraries.map((library) => {
          return library.fileName;
        })
      });
      this.saveRuns();
    },
    deleteRun: function (index) {
      delete this.runs[index];
      this.runs = this.runs.filter(Boolean);
      this.saveRuns();
    }
  },
  computed: {
    average: function () {
      let total = 0;
      this.durations.forEach((duration) => {
        total = total + duration;
      });
      return Math.round(total / this.durations.length);
    },
    fastest: function () {
      let fastest = Infinity;
      this.durations.forEach((duration) => {
        if (duration < fastest) {
          fastest = duration;
        }
      });
      return fastest;
    },
    slowest: function () {
      let slowest = 0;
      this.durations.forEach((duration) => {
        if (duration > slowest) {
          slowest = duration;
        }
      });
      return slowest;
    },
    durations: function () {
      return this.runs.map((run) => {
        return run.duration;
      });
    },
    ladybirdVersion: function () {
      const browsers = window.navigator?.userAgent?.split(' ') || [];
      const ladyBirdMatch = browsers
        .filter((browser) => {
          return browser.startsWith('Ladybird');
        }) || [];
      const ladyBird = ladyBirdMatch[0] || '';
      const version = ladyBird.replace('Ladybird/', '');
      return version || '';
    }
  },
  created: function () {
    this.loadRuns();
  }
};
</script>

<style>
.past-runs {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  margin-bottom: 10rem;
  transition: 2s ease all;
  h2 {
    color: var(--green);
    font-family: Melting Dessert, Lato, sans-serif;
    font-size: 40px;
    font-weight: 100;
  }
  table {
    max-width: 666px;
    margin-top: 3rem;
  }
}
.past-runs-top {
  display: flex;
  align-items: center;
  justify-content: space-evenly;
  flex-wrap: wrap;
  gap: 1rem;
  width: 100%;
  padding: 0rem 1rem;
  transition: 2s ease all;
}
.past-runs-confirmation,
.past-runs-delete-icon-container {
  display: inline-block;
  min-width: 93.25px;
  font-size: 0px;
}
.past-runs-delete-icon {
  display: inline-block;
  border: 0px;
  padding: 0px;
  margin: 0px;
  text-decoration: none;
  cursor: pointer;
}
.past-runs-delete-text,
.past-runs-keep-text {
  display: inline-block;
  height: 30px;
  background-image: url('/csslop-browser-benchmark/icon-box.png');
  background-repeat: no-repeat;
  font-family: Melting Dessert;
  font-size: 20px;
  line-height: 30px;
  text-decoration: none;
}
.past-runs-delete-text {
  background-position-x: 0px;
  background-position-y: 1px;
  background-size: 47px 30px;
}
.past-runs-keep-text {
  background-position-x: -1px;
  background-position-y: -2px;
  background-size: 44px 30px;
  padding-left: 4px;
  padding-right: 5px;
  vertical-align: 0px;
  transform: translateY(2px);
}
.past-runs-short {
  display: none;
}
.past-runs-very-short {
  display: none;
}
@media (width < 700px) {
  .past-runs {
    margin-bottom: 8rem;
  }
}
@media (width < 600px) {
  .past-runs table {
    font-size: 14px;
  }
  .past-runs-long {
    display: none;
  }
  .past-runs-very-short + .past-runs-long {
    display: inline-block;
  }
  .past-runs-short {
    display: inline-block;
  }
}
@media (width < 350px) {
  .past-runs-very-short + .past-runs-short {
    display: none;
  }
  .past-runs-very-short + .past-runs-long {
    display: none;
  }
  .past-runs-very-short {
    display: inline-block;
  }
}
@media (width < 320px) {
  .past-runs-top {
    font-size: 14px;
  }
  .past-runs-confirmation,
  .past-runs-delete-icon-container {
    min-width: 0px;
  }
  .past-runs {
    th {
      font-size: 10px;
    }
    td {
      &:nth-of-type(1),
      &:nth-of-type(2),
      &:nth-of-type(3),
      &:nth-of-type(5) {
        font-size: 10px;
      }
    }
  }
}
</style>
