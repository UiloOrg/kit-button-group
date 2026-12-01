<script setup lang="ts">
import { UButton } from '@uilo/kit-button';

import { UButtonGroup } from '@uilo/kit-button-group';
</script>

<template>
  <div class="example-stack">
    <section class="demo-item">
      <h3 class="demo-item__title">小尺寸</h3>
      <UButtonGroup size="sm" variant="secondary" label="小尺寸">
        <UButton>左对齐</UButton>
        <UButton>居中</UButton>
        <UButton>右对齐</UButton>
      </UButtonGroup>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">纵向排列</h3>
      <UButtonGroup size="lg" variant="primary" label="纵向排列" vertical>
        <UButton>复制</UButton>
        <UButton>粘贴</UButton>
        <UButton>删除</UButton>
      </UButtonGroup>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">占满宽度</h3>
      <UButtonGroup block label="占满宽度">
        <UButton>取消</UButton>
        <UButton variant="primary">保存</UButton>
      </UButtonGroup>
    </section>
  </div>
</template>

<style scoped>
.example-stack {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: var(--uilo-space-4);
}

.demo-item {
  display: grid;
  justify-items: start;
  flex: 1 1 100%;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
