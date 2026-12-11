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
    transition: 2s ease all;
  }
  h1 {
    margin: -19px 0px 0px 0px;
    color: var(--green);
    font-family: Melting Dessert, sans-serif;
    font-size: 31px;
    text-align: center;
    transition: 2s ease all;
  }
}
@media (width < 675px) {
  .app-header {
    img {
      max-width: 300px;
    }
    h1 {
      margin-top: 0px;
    }
  }
}
@media (width < 380px) {
  .app-header {
    img {
      max-width: 200px;
    }
    h1 {
      font-size: 26px;
    }
  }
}
@media (width < 230px) {
  .app-header {
    img {
      max-width: 150px;
    }
    h1 {
      font-size: 21px;
    }
  }
}
</style>
