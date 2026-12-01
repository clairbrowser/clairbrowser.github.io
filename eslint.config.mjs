// @ts-check
import withNuxt from "./.nuxt/eslint.config.mjs";

export default withNuxt({
  rules: {
    // Oxfmt decides how tags close, and it writes void elements as <img />.
    "vue/html-self-closing": "off",
  },
});
