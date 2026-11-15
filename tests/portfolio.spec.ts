import { test, expect } from '@playwright/test';

test.describe('Dheeraj Vemula Portfolio QA Test Suite', () => {

  test('01: Homepage loads successfully with correct metadata and no console errors', async ({ page }) => {
    const consoleErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });

    await page.goto('/');
    await page.waitForLoadState('networkidle');

    // Title check with the check
    await expect(page).toHaveTitle(/Dheeraj Vemula.*QA Automation Architect/);

    // Meta check
    const metaDescription = page.locator('meta[name="description"]');
    await expect(metaDescription).toHaveAttribute(
      'content',
      /12\+ years of experience designing enterprise automation frameworks/
    );

    // Hero content checks
    await expect(page.locator('h1')).toContainText('ENGINEERING QUALITY.');
    await expect(page.locator('h1')).toContainText('BUILDING CONFIDENCE.');
    await expect(page.locator('text=DHEERAJ VEMULA').first()).toBeVisible();
    await expect(page.locator('text=QA Automation Architect | SDET').first()).toBeVisible();

    // Verify zero console errors
    expect(consoleErrors).toEqual([]);
  });

  test('02: Every major section is rendered and accessible', async ({ page }) => {
    await page.goto('/');

    const expectedSections = [
      '#hero',
      '#about',
      '#expertise',
      '#experience',
      '#work',
      '#lab',
      '#journal',
      '#beyond-engineering',
      '#contact',
    ];

    for (const sectionId of expectedSections) {
      const section = page.locator(sectionId);
      await expect(section).toBeAttached();
      await expect(section).toBeVisible();
    }

    // Verify About section content
    await expect(page.locator('text=Beyond Automation. Engineering Quality.')).toBeVisible();
    await expect(page.locator('text=12 Years').first()).toBeVisible();
    await expect(page.locator('text=Bachelor of Science (BSc)')).toBeVisible();

    // Verify Expertise Domains
    await expect(page.locator('text=Automation Architecture').first()).toBeVisible();
    await expect(page.locator('text=AI-Driven Test Engineering').first()).toBeVisible();
    await expect(page.locator('text=Quality Engineering Strategy').first()).toBeVisible();
    await expect(page.locator('text=Engineering Experiments').first()).toBeVisible();

    // Verify Experience Timeline companies scoped with exact match
    await expect(page.locator('#experience').getByText('Optum Global Solutions', { exact: true })).toBeVisible();
    await expect(page.locator('#experience').getByText('Wells Fargo', { exact: true })).toBeVisible();
    await expect(page.locator('#experience').getByText('Accenture', { exact: true })).toBeVisible();

    // Verify Case Studies
    await expect(page.locator('text=AI-Powered Test Automation Agent').first()).toBeVisible();
    await expect(page.locator('text=Intelligent Defect Reporting Platform').first()).toBeVisible();
    await expect(page.locator('text=Enterprise Automation Framework').first()).toBeVisible();

    // Verify Lab headline
    await expect(page.locator('text=Curiosity Builds Better Engineers.')).toBeVisible();

    // Verify Achievements
    await expect(page.locator('text=Five Diamond Bravo Awards').first()).toBeVisible();
    await expect(page.locator('text=Productivity Award').first()).toBeVisible();

    // Verify Beyond Engineering section content
    await expect(page.locator('text=When I\'m not engineering, I\'m on the field.')).toBeVisible();
    await expect(page.locator('text=Eleven Chargers').first()).toBeVisible();
    await expect(page.locator('text=Wicketkeeping').first()).toBeVisible();
    await expect(page.locator('text=Batting').first()).toBeVisible();
  });

  test('03: Desktop navigation and smooth scroll triggers', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');

    // Click on "Expertise" link
    await page.locator('header button:has-text("EXPERTISE")').click();
    await page.waitForTimeout(600);

    const expertiseSection = page.locator('#expertise');
    await expect(expertiseSection).toBeInViewport();
  });

  test('04: Mobile navigation menu works on small viewports', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');

    const hamburger = page.locator('header button[aria-label="Open Menu"]');
    await expect(hamburger).toBeVisible();
    await hamburger.click();

    // Verify drawer links appear
    const aboutMobileLink = page.locator('header button:has-text("ABOUT")').last();
    await expect(aboutMobileLink).toBeVisible();
    await aboutMobileLink.click();

    await page.waitForTimeout(600);
    await expect(page.locator('#about')).toBeInViewport();
  });

  test('05: CTA buttons and Resume download link are valid', async ({ page, request }) => {
    await page.goto('/');

    // Primary CTA click scrolls to work
    const exploreWorkBtn = page.locator('button:has-text("EXPLORE MY WORK")');
    await expect(exploreWorkBtn).toBeVisible();
    await exploreWorkBtn.click();
    await page.waitForTimeout(600);
    await expect(page.locator('#work')).toBeInViewport();

    // Resume Download test
    const resumeLink = page.locator('a[download]:has-text("RESUME")').first();
    await expect(resumeLink).toBeVisible();
    const resumeHref = await resumeLink.getAttribute('href');
    expect(resumeHref).toBeTruthy();

    // Request the PDF URL to verify it returns HTTP 200 and valid PDF headers
    const response = await request.get(resumeHref!);
    expect(response.status()).toBe(200);
    const body = await response.body();
    expect(body.toString()).toContain('%PDF');
  });

  test('06: Interactive Case Study and Journal Modals open and close', async ({ page }) => {
    await page.goto('/');

    // Open Case Study modal
    const fullSpecBtn = page.locator('button:has-text("FULL ARCHITECTURAL SPEC")').first();
    await fullSpecBtn.click();

    const dialog = page.locator('div[role="dialog"]');
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText('AI-Powered Test Automation Agent');

    // Press Escape to close modal
    await page.keyboard.press('Escape');
    await expect(dialog).not.toBeVisible();

    // Open Journal modal
    const journalArticle = page.locator('text=Designing Scalable Selenium Automation Frameworks with C#');
    await journalArticle.scrollIntoViewIfNeeded();
    await journalArticle.click();

    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText('Article Abstract');

    // Close via Close button
    await page.locator('button[aria-label="Close dialog"]').click();
    await expect(dialog).not.toBeVisible();
  });

  test('07: No horizontal overflow on desktop, tablet, and mobile', async ({ page }) => {
    const viewports = [
      { width: 1440, height: 900 },
      { width: 768, height: 1024 },
      { width: 375, height: 667 },
    ];

    for (const vp of viewports) {
      await page.setViewportSize(vp);
      await page.goto('/');
      await page.waitForTimeout(300);

      const hasHorizontalScrollbar = await page.evaluate(() => {
        return document.documentElement.scrollWidth > document.documentElement.clientWidth;
      });

      expect(
        hasHorizontalScrollbar,
        `Viewport ${vp.width}x${vp.height} should not overflow horizontally`
      ).toBe(false);
    }
  });

  test('08: Portrait component displays without placeholder disclaimer', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByText('Replace with professional portrait')).toHaveCount(0);
    await expect(page.getByText('swap with official studio shoot')).toHaveCount(0);
    await expect(page.locator('text=Verified Profile').first()).toBeVisible();
    await expect(page.locator('#hero img[alt="Dheeraj Vemula - Close Focus Portrait"]')).toBeVisible();
  });

  test('09: Reduced motion preference is respected without script exceptions', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');

    // Page must still render cleanly
    await expect(page.locator('h1')).toContainText('ENGINEERING QUALITY.');
    await expect(page.locator('#work')).toBeVisible();
  });

  test('10: Beyond Engineering section displays cricket leadership and gallery', async ({ page }) => {
    await page.goto('/');

    const cricketSection = page.locator('#beyond-engineering');
    await expect(cricketSection).toBeVisible();
    await expect(cricketSection.locator('text=Eleven Chargers').first()).toBeVisible();
    await expect(cricketSection.locator('text=Player & Team Captain').first()).toBeVisible();
    await expect(cricketSection.locator('text=Wicketkeeping').first()).toBeVisible();
    await expect(cricketSection.locator('text=Batting').first()).toBeVisible();
    await expect(cricketSection.locator('text=Editorial Match Gallery').first()).toBeVisible();
  });

});
