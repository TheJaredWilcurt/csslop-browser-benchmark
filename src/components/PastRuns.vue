<template>
  <div class="past-runs">
    <h2>Past Runs</h2>
    <div class="past-runs-top">
      <div>
        <strong>Average:</strong>
        {{ average / 1000 }}s
      </div>

      <div>
        <strong>Peak:</strong>
        {{ peak / 1000 }}s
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
    addRun: function (totalTime, selectedLibraries, version) {
      this.runs.unshift({
        csslopVersion: version,
        timeStamp: Date.now(),
        duration: totalTime,
        libraries: selectedLibraries.map((library) => {
          return library.fileName;
        })
      });
      const runs = JSON.stringify(this.runs);
      window.localStorage.setItem(KEY, runs);
    }
  },
  computed: {
    average: function () {
      let total = 0;
      this.durations.forEach((duration) => {
        total = total + duration;
      });
      return total / this.durations.length;
    },
    peak: function () {
      let peak = Infinity;
      this.durations.forEach((duration) => {
        if (duration < peak) {
          peak = duration;
        }
      });
      return peak;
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
  table {
    width: 100%;
    max-width: 666px;
    border-collapse: collapse;
    margin-top: 3rem;
  }
  thead tr {
    background: var(--bg);
    position: sticky;
    top: 0px;
  }
  tbody tr:hover {
    background: #FFF2;
  }
}
.past-runs-top {
  display: flex;
  align-items: center;
  justify-content: space-around;
  width: 100%;
}
</style>
