import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('button-group：分组语义、尺寸、层级、纵向与满宽', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);

  const basicGroup = page.locator('#basic [role="group"]');
  await expect(basicGroup).toHaveAttribute('aria-label', '视图切换');
  await expect(basicGroup.getByRole('button')).toHaveCount(3);
  await captureStep(page, testInfo, '01-basic');

  const sizes = page.locator('#sizes');
  const groups = sizes.locator('[role="group"]');
  await expect(groups).toHaveCount(3);

  const small = groups.nth(0);
  await expect(small).toHaveAttribute('aria-label', '小尺寸');
  await expect(small.getByRole('button').first()).toHaveClass(/u-button--sm/);
  await expect(small.getByRole('button').first()).toHaveClass(/u-button--secondary/);

  const vertical = groups.nth(1);
  await expect(vertical).toHaveClass(/u-button-group--vertical/);
  await expect(vertical.getByRole('button').first()).toHaveClass(/u-button--lg/);
  await expect(vertical.getByRole('button').first()).toHaveClass(/u-button--primary/);

  const block = groups.nth(2);
  await expect(block).toHaveClass(/u-button-group--block/);
  const widths = await block
    .locator('.u-button')
    .evaluateAll((nodes) => nodes.map((node) => node.getBoundingClientRect().width));
  expect(widths[0]).toBeGreaterThan(300);
  expect(Math.abs(widths[0] - widths[1])).toBeLessThanOrEqual(1);
  await captureStep(page, testInfo, '02-sizes');

  expect(errors).toEqual([]);
});
