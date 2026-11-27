<script setup>
import DefaultTheme from 'vitepress/theme';
import { onMounted, nextTick } from 'vue';
import { useRouter } from 'vitepress';
import mediumZoom from 'medium-zoom';

const { Layout } = DefaultTheme;
const router = useRouter();

const setupMediumZoom = async () => {
  await nextTick();
  mediumZoom('[data-zoomable]', {
    background: 'transparent',
  });
};

onMounted(setupMediumZoom);
router.onAfterRouteChange = setupMediumZoom;
</script>

<template>
  <Layout />
</template>

<style>
.medium-zoom-overlay {
  backdrop-filter: blur(5rem);
}

.medium-zoom-overlay,
.medium-zoom-image--opened {
  z-index: 999;
}
</style>
