const { test, expect } = require('@playwright/test');

test('plots functions and calculates convolution and FFTs', async ({ page }) => {
    const pageErrors = [];
    page.on('pageerror', error => pageErrors.push(error.message));

    await page.goto('/');

    await expect(page).toHaveTitle('Signal Convolution Simulator');
    await expect(page.locator('#txt_func_f')).toHaveValue('sin(x)');
    await expect(page.locator('#txt_func_g')).toHaveValue('cos(x)');
    await expect(page.locator('#graph_f .main-svg').first()).toBeVisible();
    await expect(page.locator('#graph_g .main-svg').first()).toBeVisible();

    await page.locator('#btn_calc_conv').click();
    await expect(page.locator('#graph_conv .main-svg').first()).toBeVisible({ timeout: 30000 });
    await expect(page.locator('#loading_icon')).not.toHaveClass(/fa-spin/);

    await page.locator('#btn_calc_fft_f').click();
    await expect(page.locator('#graph_fft_f .main-svg').first()).toBeVisible();
    await page.locator('#btn_calc_fft_g').click();
    await expect(page.locator('#graph_fft_g .main-svg').first()).toBeVisible();

    expect(pageErrors).toEqual([]);
});

test('uses g(x) range and shift for its FFT and reports invalid expressions', async ({ page }) => {
    await page.goto('/');
    await page.locator('#slider_range_g').evaluate(element => {
        $(element).data('ionRangeSlider').update({ from: -2, to: 4 });
    });
    await page.locator('#slider_shift_g').evaluate(element => {
        $(element).data('ionRangeSlider').update({ from: 3 });
    });
    await page.locator('#btn_calc_fft_g').click();

    const frequencies = await page.locator('#graph_fft_g').evaluate(graph => graph.data[0].x);
    expect(frequencies[0]).toBeCloseTo(-255 / 6, 10);
    expect(frequencies[frequencies.length - 1]).toBeCloseTo(256 / 6, 10);

    await page.locator('#txt_func_f').fill('not valid !!!');
    await page.locator('#txt_func_f').press('Enter');
    await expect(page.locator('#invalid_f_error')).toHaveText('invalid function');
});
