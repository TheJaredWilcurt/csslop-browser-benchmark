<template>
  <footer class="app-footer">

    <a
      id="github-logo"
      class="app-footer-github-link"
      href="https://github.com/TheJaredWilcurt/csslop-browser-benchmark"
      title="GitHub"
    >
      <img
        alt="GitHub logo"
        class="app-footer-github"
        :src="'/csslop-browser-benchmark/github.png'"
      />
    </a>

    <div>
      100% by
      <a href="https://github.com/TheJaredWilcurt">TheJaredWilcurt</a>
      (0% by AI)<br />
      MIT Licensed<br />
      ©2026
    </div>

  </footer>
</template>

<script>
export default {
  name: 'AppFooter'
};
</script>

<style>
.app-footer {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 2rem;
  font-size: 11px;
  line-height: 1.5;
  text-align: center;
  transition: 2s ease all;
}
.app-footer-github {
  width: 100px;
  transition: 2s ease all;
}
@media (width < 550px) {
  .app-footer {
    gap: 1.5rem;
  }
  .app-footer-github {
    width: 85px;
  }
}
@media (width < 380px) {
  .app-footer {
    gap: 1.25rem;
  }
  .app-footer-github {
    width: 75px;
  }
}
@media (width < 300px) {
  .app-footer {
    gap: 1rem;
  }
  .app-footer-github {
    width: 65px;
  }
}
</style>
