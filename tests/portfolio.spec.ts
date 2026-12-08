import { test, expect } from '@playwright/test';

test.describe('Dheeraj Vemula portfolio', () => {
  test('loads with correct metadata, hero and no console errors', async ({ page }) => {
    const consoleErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    await page.goto('/');
    await page.waitForLoadState('networkidle');

    await expect(page).toHaveTitle(/Dheeraj Vemula \| QA Automation Architect/);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /QA automation architect/);
    await expect(page.locator('h1')).toContainText('that help teams ship with confidence');
    await expect(page.locator('#hero img[alt="Portrait of Dheeraj Vemula"]')).toBeVisible();
    await page.locator('#hero dl').scrollIntoViewIfNeeded();
    await expect(page.locator('#hero dl')).toContainText('5×');

    expect(consoleErrors).toEqual([]);
  });

  test('renders every section with the expected content', async ({ page }) => {
    await page.goto('/');

    for (const id of ['#hero', '#about', '#work', '#experience', '#builds', '#contact']) {
      await expect(page.locator(id)).toBeAttached();
    }

    // Education stays omitted until confirmed; no implied verification badges
    await expect(page.locator('text=Bachelor of Science (BSc)')).toHaveCount(0);
    await expect(page.locator('text=Verified Profile')).toHaveCount(0);

    const experience = page.locator('#experience');
    for (const company of ['Optum', 'Wells Fargo', 'Accenture']) {
      await expect(experience.getByRole('heading', { name: company })).toBeAttached();
    }
    await expect(experience.getByText('5× Diamond Bravo')).toBeAttached();
    await expect(experience.getByText('Productivity Award')).toBeAttached();

    const work = page.locator('#work');
    for (const title of [
      'AI-Powered Test Automation Agent',
      'Intelligent Defect Reporting Tool',
      'Enterprise Automation Framework',
      'Low-Code Automation Enablement',
    ]) {
      await expect(work.getByRole('heading', { name: title })).toBeAttached();
    }

    await expect(page.locator('#beyond')).toHaveCount(0);
    await expect(page.getByText('Eleven Chargers')).toHaveCount(0);
  });

  test('desktop navigation scrolls to sections', async ({ page }) => {
    await page.goto('/');
    await page.locator('header nav a:has-text("Experience")').click();
    await expect(page.locator('#experience')).toBeInViewport();
  });

  test('mobile menu opens and navigates', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');

    const toggle = page.locator('header button[aria-label="Open menu"]');
    await expect(toggle).toBeVisible();
    await toggle.click();

    await page.locator('header a:has-text("About")').last().click();
    await expect(page.locator('#about')).toBeInViewport();
  });

  test('CTA scrolls to work and résumé link serves a PDF', async ({ page, request }) => {
    await page.goto('/');

    await page.locator('#hero a:has-text("See my work")').click();
    await expect(page.locator('#work')).toBeInViewport();

    const resumeHref = await page.locator('#hero a[download]').getAttribute('href');
    expect(resumeHref).toBeTruthy();
    const response = await request.get(resumeHref!);
    expect(response.status()).toBe(200);
    expect((await response.body()).toString()).toContain('%PDF');
  });

  test('contact offers email, LinkedIn and GitHub', async ({ page }) => {
    await page.goto('/');
    const contact = page.locator('#contact');
    await expect(contact.locator('a[href^="mailto:"]')).toBeAttached();
    await expect(contact.locator('a[href*="linkedin.com/in/dheerajvemula"]')).toBeAttached();
    await expect(contact.locator('a[href*="github.com"]')).toBeAttached();
  });

  test('side projects are labelled personal, with no forks, copies or AI-tool name-dropping', async ({ page }) => {
    await page.goto('/');
    const builds = page.locator('#builds');
    for (const title of ['Operation Skyfall', 'SmartExpenses', 'CCTV-TV']) {
      await expect(builds.getByRole('heading', { name: title })).toBeAttached();
    }
    await expect(page.locator('a[href*="cursor-vip"]')).toHaveCount(0);
    await expect(builds).toContainText('personal projects, not work for any employer');
    for (const tool of ['Claude Code', 'Codex', 'Cline', 'DeepSeek']) {
      await expect(page.getByText(tool)).toHaveCount(0);
    }
  });

  test('no horizontal overflow on desktop, tablet and mobile', async ({ page }) => {
    for (const vp of [
      { width: 1440, height: 900 },
      { width: 768, height: 1024 },
      { width: 375, height: 667 },
    ]) {
      await page.setViewportSize(vp);
      await page.goto('/');
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth
      );
      expect(overflow, `${vp.width}x${vp.height} should not overflow`).toBe(false);
    }
  });

  test('content is visible with reduced motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await expect(page.locator('#work h2')).toBeVisible();
  });
});
