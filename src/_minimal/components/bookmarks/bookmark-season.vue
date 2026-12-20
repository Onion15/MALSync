<template>
  <span v-if="season" class="season" :class="{ current: season.current }">
    <span v-if="season.current" aria-hidden="true">★</span>{{ season.label }}
  </span>
</template>

<script lang="ts" setup>
import { computed, PropType } from 'vue';
import type { bookmarkItem } from '../../minimalClass';
import { animeSeason } from '../../utils/animeSeason';

const props = defineProps({
  item: { type: Object as PropType<bookmarkItem>, required: true },
});

const season = computed(() =>
  props.item.type === 'anime' ? animeSeason(props.item.premiere) : null,
);
</script>

<style lang="less" scoped>
.season {
  position: absolute;
  top: 8px;
  inset-inline-start: 8px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 8px;
  border-radius: 12px;
  background: rgb(18 19 32 / 86%);
  color: white;
  font-size: 12px;
  line-height: 1.3;
  font-weight: 600;
  white-space: nowrap;
  pointer-events: none;
}

.current {
  background: #a4efcf;
  color: #12392e;
}
</style>
