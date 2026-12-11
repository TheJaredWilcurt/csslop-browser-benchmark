<template>
  <header class="app-header">
    <img
      alt="CSSLOP Logo"
      :src="'/csslop-browser-benchmark/csslop-logo.png'"
    />
    <h1>
      BROWSER BENCHMARK
    </h1>
  </header>
</template>

<script>
export default {
  name: 'AppHeader'
};
</script>

<style>
.app-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  img {
    width: 100%;
    max-width: 442px;
    vertical-align: center;
  }
  h1 {
    margin: -19px 0px 0px 0px;
    color: #00C000;
    font-family: Melting Dessert, sans-serif;
    font-size: 31px;
    text-align: center;
  }
}
</style>
