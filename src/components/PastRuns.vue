<template>
  <div class="past-runs">
    <h2>Past Runs</h2>
    <div class="past-runs-top">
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
    <table>
      <thead>
        <tr>
          <th>Date</th>
          <th>Time</th>
          <th>CSSLOP</th>
          <th>Duration</th>
          <th>Minified Files</th>
          <th>Delete</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(run, runIndex) in runs"
          :key="'run' + runIndex"
        >
          <td align="center">{{ (new Date(run.timeStamp)).toLocaleDateString() }}</td>
          <td align="center">{{ (new Date(run.timeStamp)).toLocaleTimeString() }}</td>
          <td align="center">v{{ run.csslopVersion }}</td>
          <td align="center">{{ (run.duration / 1000) }}s</td>
          <td v-if="showFileNames">{{ run.libraries.map((name) => name.replace('.css', '')).join(', ') }}</td>
          <td v-else align="center">{{ run.libraries.length }}</td>
          <td align="center">
            <span v-if="run.confirmDelete">
              <a
                v-text="'Keep'"
                class="past-runs-keep-text"
                href="#"
                title="Keep this past run"
                @click.prevent="run.confirmDelete = false"
              ></a>&nbsp;<a
                v-text="'Delete'"
                class="past-runs-delete-text"
                href="#"
                title="Permanently delete this past run"
                @click.prevent="deleteRun(runIndex)"
              ></a>
            </span>
            <img
              v-else
              alt="Delete this past run"
              class="past-runs-delete-icon"
              tabindex="0"
              role="button"
              :src="'/csslop-browser-benchmark/icon-x.png'"
              @click="run.confirmDelete = true"
              @keyup.enter="run.confirmDelete = true"
              @keydown.space.prevent="run.confirmDelete = true"
            />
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
  justify-content: space-around;
  width: 100%;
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
</style>
