<template>
  <footer class="app-footer">

    <a
      id="github-logo"
      class="app-footer-github-link"
      href="https://github.com/TheJaredWilcurt/csslop-browser-benchmark"
      title="GitHub"
    >
      <svg class="app-footer-github" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
        <path d="M512 0a512 512 0 0 0-162 998c26 4 35-11 35-25v-95c-129 24-162-31-173-60-5-15-30-60-52-72-18-10-44-34-1-34 41-1 69 37 79 52 46 78 120 56 149 42q9-49 33-68c-114-13-233-57-233-253 0-56 20-102 52-137-5-13-23-66 5-136 0 0 43-14 141 52a475 475 0 0 1 256 0c98-66 141-52 141-52 28 70 10 123 5 136q51 53 53 137c0 197-120 240-234 253 19 16 35 47 35 95l-1 140c0 14 10 30 35 25A513 513 0 0 0 512 0" />
        <title>GitHub</title>
      </svg>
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
  fill: var(--green);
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
