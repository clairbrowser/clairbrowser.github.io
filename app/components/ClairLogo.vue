<!-- Clair's icon, drawn inline. As an <img>, Safari draws the SVG's filters at
     one pixel per point, which blurs the cabbit on a Retina display; inline,
     the whole drawing follows the screen's resolution. The file is a verbatim
     copy of resources/icon/logo-large.svg, the fully detailed drawing, in the
     clair repository. Each logo on a page prefixes the drawing's ids with its
     own, so two logos never share one. -->
<script setup lang="ts">
import source from "~/assets/images/logo.svg?raw";

const prefix = `logo-${useId().replace(/[^\w-]/g, "")}-`;
const svg = source.replaceAll('id="', `id="${prefix}`).replaceAll("url(#", `url(#${prefix}`);
</script>

<template>
  <!-- eslint-disable-next-line vue/no-v-html -- the site's own file, not user input -->
  <span aria-hidden="true" class="block [&>svg]:size-full" v-html="svg" />
</template>
