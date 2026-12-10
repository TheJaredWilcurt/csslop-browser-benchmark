<template>
  <div class="benchmark">
    <table>
      <thead>
        <tr>
          <th>Library</th>
          <th>Version</th>
          <th>Size</th>
          <th>Status</th>
          <th>Duration</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="library in libraries"
          :key="library.fileName"
        >
          <td>{{ library.name }}</td>
          <td>{{ library.version }}</td>
          <td align="right">{{ (Math.round(library.size / 1024 * 100) / 100).toLocaleString() }}KB</td>
          <td>{{ library.status }}</td>
          <td>{{ library.duration }}ms</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import realWorldLibraries from 'real-world-css-libraries/metadata.json' with { type: 'json' };

export default {
  name: 'BenchMark',
  data: function () {
    return {
      libraries: []
    };
  },
  methods: {
    initializeLibraries: function () {
      this.libraries = realWorldLibraries.map((library) => {
        return {
          name: library.name,
          fileName: library.fileName,
          size: library.size,
          version: library.version,
          status: 'status',
          duration: 0
        };
      });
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
}
</style>
