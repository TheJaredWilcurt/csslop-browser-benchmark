<template>
  <div class="app-statement">
    <a
      class="app-statment-revealer"
      href="#"
      @click.prevent="show = !show"
    >What is this?</a>
    <AccordionContainer :show="show">
      <h2>What is CSSLOP?</h2>
      <p class="app-statment-paragraph">
        <a
          v-text="'CSSLOP'"
          href="https://github.com/TheJaredWilcurt/csslop"
          target="_blank"
          title="CSSLOP GitHub"
        ></a> is a pure JavaScript implementation of an advanced
        <a
          v-text="'CSS minifier'"
          href="https://www.keithcirkel.co.uk/css-minify-tests/#vendors"
          target="_blank"
          title="CSS Minify Tests"
        ></a>. It takes in any string of CSS, fixes common syntactical errors
        that prevent parsing, parses to an Abstract Syntax Tree (AST),
        manipulates the tree performing advanced optimizations (resolving
        <code>calc</code>s, color precision rounding, re-nesting, safe
        reordering, rule merging, deduplication, at-rule nesting and reordering,
        etc), then serializes the AST back to a string with meaningless
        whitespace removed. This produces a much smaller CSS file that is faster
        to download, but still results in the same styles being applied on the
        page.
      </p>
      <h2>What does this site do?</h2>
      <p class="app-statment-paragraph">
        This website pulls in hundreds of real-world CSS libraries, and lets
        you test, on your computer, in your browser, how long it takes to minify
        each one. You can control the CSSLOP version, to allow re-runs of it
        in the future for comparisons. And you can isolate which libraries to
        run or skip.
      </p>
      <h2>How are results calculated?</h2>
      <p class="app-statment-paragraph">
        When you click the "Run benchmark" button below, it will clear results
        of the last run on the selected libraries, download the library as a
        string, minify the string with CSSLOP, and update the results
        one-at-a-time for the selected libraries. The times shown are only for
        the minification part. UI updates and download times should not impact
        the time. However, your OS, what browser you use, and any machine noise
        will impact results. So, it's best to run the benchmark a few times to
        get an average result. Each run is saved to local storage and visible at
        the bottom of the page.
      </p>
      <h2>AI Disclosure</h2>
      <p class="app-statment-paragraph">
        Though the CSSLOP minification library, as it's name implies, is a vibe
        coded slopfest, this bench&shy;marking website was fully
        hand&shy;crafted (in about a day), including the artwork/icons which
        was created just for this project. Paint splatter photos come from
        <a
          v-text="'dschmieding'"
          href="https://flickr.com/photos/36238268@N03/8514140607/in/photolist-dcjiJx-7vZn3K-6c2Y3U-8pmYp7-79LHMz-5QP4Nb-7a8q4T-5GZ3mQ-5GUJQV-9LRTrV-78cb96-dYncSe-dYncnH-dYsULu-dYsUZC-dYncWi-dYsUq3-dYncCP-xNLuP-fx6Y7x-mWz26a-29YsohV-2kB3Pmr-dYncHr-72gcsA-5WoDE-22iBXUc-4Q2Xd-amU3ps-czVqXu-amU4aG-amRf54-amReiz-2qYHoy3-amU36s-amU3VW-7aLgHL-amRfWc-o33P5D-amU2Rb-amRfgk-amRfuk-5WoEi-DmRruJ-9w9fch-51gT2b/"
          rel="nofollow"
          target="_blank"
          title="dschmieding on Flickr"
        ></a>.
      </p>
    </AccordionContainer>
  </div>
</template>

<script>
import AccordionContainer from '@/components/AccordionContainer.vue';

export default {
  name: 'AppStatement',
  components: {
    AccordionContainer
  },
  data: function () {
    return {
      show: false
    };
  }
};
</script>
<style>
.app-statement {
  padding: 2rem 5rem 0rem;
  transition: 2s ease all;
  h2 {
    display: block;
    margin: 2.5rem 0rem -0.5rem;
    font-family: Melting Dessert, Lato, sans-serif;
    font-size: 28px;
    font-weight: 100;
  }
}
.app-statment-revealer {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  max-width: 180px;
  border-bottom: 1px solid var(--green);
  margin: 0px auto;
  padding: 0px 0px 10px 0px;
  text-decoration: none;
}
.app-statment-paragraph {
  text-indent: 2rem;
  transition: 2s ease all;
  code {
    background: #FFF1;
    border-radius: 8px;
    padding: 2px 8px;
    font-family: monospace;
    font-size: 0.85em;
  }
}
@media (width < 660px) {
  .app-statement {
    padding-left: 1rem;
    padding-right: 1rem;
  }
}
@media (width < 360px) {
  .app-statement {
    padding-left: 5px;
    padding-right: 5px;
    h2 {
      font-size: 22px;
    }
    p {
      font-size: 0.8rem;
    }
  }
  .app-statment-paragraph {
    text-indent: 1rem;
  }
}
</style>
