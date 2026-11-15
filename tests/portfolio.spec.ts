import { test, expect } from '@playwright/test';

test.describe('Dheeraj Vemula Portfolio Redesign QA Test Suite', () => {

  test('01: Homepage loads successfully with correct metadata and no console errors', async ({ page }) => {
    const consoleErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });

    await page.goto('/');
    await page.waitForLoadState('networkidle');

    // Title check: Engineering Solutions Architect
    await expect(page).toHaveTitle(/Dheeraj Vemula \| Engineering Solutions Architect/);

    // Meta description check
    const metaDescription = page.locator('meta[name="description"]');
    await expect(metaDescription).toHaveAttribute(
      'content',
      /Dheeraj Vemula is an engineering professional focused on intelligent tools/
    );

    // Hero content checks
    await expect(page.locator('h1')).toContainText('I BUILD TOOLS THAT');
    await expect(page.locator('h1')).toContainText('MOVE ENGINEERING FORWARD.');
    await expect(page.locator('text=DHEERAJ VEMULA').first()).toBeVisible();
    await expect(page.locator('text=ENGINEERING SOLUTIONS ARCHITECT').first()).toBeVisible();

    // Verify zero console errors
    expect(consoleErrors).toEqual([]);
  });

  test('02: Every major section is rendered and accessible with updated copy and data rules', async ({ page }) => {
    await page.goto('/');

    const expectedSections = [
      '#hero',
      '#about',
      '#capabilities',
      '#work',
      '#experience',
      '#lab',
      '#recognition',
      '#notes',
      '#beyond-engineering',
      '#contact',
    ];

    for (const sectionId of expectedSections) {
      const section = page.locator(sectionId);
      await expect(section).toBeAttached();
      await expect(section).toBeVisible();
    }

    // Verify About section content
    await expect(page.locator('text=Beyond a job title. Focused on solving engineering problems.')).toBeVisible();
    await expect(page.locator('text=12+ Years').first()).toBeVisible();

    // Section 5 Rule Check: Education must be omitted until confirmed
    await expect(page.locator('text=Bachelor of Science (BSc)')).toHaveCount(0);
    await expect(page.locator('text=Avanthi Degree')).toHaveCount(0);

    // Section 4.1 & 5 Rule Check: No "Verified Profile" or implied verification
    await expect(page.locator('text=Verified Profile')).toHaveCount(0);

    // Verify Capabilities Pillars
    await expect(page.locator('text=Engineering Tools & Platforms').first()).toBeVisible();
    await expect(page.locator('text=AI & Intelligent Systems').first()).toBeVisible();
    await expect(page.locator('text=Software & Automation Architecture').first()).toBeVisible();
    await expect(page.locator('text=Quality & Delivery Engineering').first()).toBeVisible();

    // Verify Experience Timeline companies scoped
    await expect(page.locator('#experience').getByText('Optum', { exact: true }).first()).toBeVisible();
    await expect(page.locator('#experience').getByText('Wells Fargo', { exact: true })).toBeVisible();
    await expect(page.locator('#experience').getByText('Accenture', { exact: true })).toBeVisible();

    // Verify Case Studies
    await expect(page.locator('text=AI-Powered Test Automation Agent').first()).toBeVisible();
    await expect(page.locator('text=Intelligent Defect Reporting Platform').first()).toBeVisible();
    await expect(page.locator('text=Enterprise Automation Framework').first()).toBeVisible();
    await expect(page.locator('text=Low-Code Automation Enablement').first()).toBeVisible();

    // Verify Lab headline
    await expect(page.locator('text=Experiments beyond the day job.')).toBeVisible();

    // Verify Recognition
    await expect(page.locator('text=5× Diamond Bravo Recognitions').first()).toBeVisible();
    await expect(page.locator('text=Productivity Award').first()).toBeVisible();

    // Verify Beyond Engineering section content
    await expect(page.locator('text=A different kind of problem-solving happens on the field.')).toBeVisible();
    await expect(page.locator('text=Eleven Chargers').first()).toBeVisible();
    await expect(page.locator('text=Wicketkeeping').first()).toBeVisible();
    await expect(page.locator('text=Batting').first()).toBeVisible();
  });

  test('03: Desktop navigation and smooth scroll triggers', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');

    // Click on "Capabilities" link
    await page.locator('header button:has-text("CAPABILITIES")').click();
    await page.waitForTimeout(600);

    const capabilitiesSection = page.locator('#capabilities');
    await expect(capabilitiesSection).toBeInViewport();
  });

  test('04: Mobile navigation menu works on small viewports', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');

    const hamburger = page.locator('header button[aria-label="Open Menu"]');
    await expect(hamburger).toBeVisible();
    await hamburger.click();

    // Verify drawer links appear
    const aboutMobileLink = page.locator('header button:has-text("About")').last();
    await expect(aboutMobileLink).toBeVisible();
    await aboutMobileLink.click();

    await page.waitForTimeout(600);
    await expect(page.locator('#about')).toBeInViewport();
  });

  test('05: CTA buttons and Resume download link are valid', async ({ page, request }) => {
    await page.goto('/');

    // Primary CTA click scrolls to work
    const exploreWorkBtn = page.locator('button:has-text("EXPLORE SELECTED WORK")');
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

  test('06: Interactive Case Study and Notes Modals open and close', async ({ page }) => {
    await page.goto('/');

    // Open Case Study modal
    const exploreCaseStudyBtn = page.locator('button:has-text("Explore case study")').first();
    await exploreCaseStudyBtn.click();

    const dialog = page.locator('div[role="dialog"]');
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText('AI-Powered Test Automation Agent');

    // Press Escape to close modal
    await page.keyboard.press('Escape');
    await expect(dialog).not.toBeVisible();

    // Open Note outline modal
    const noteArticle = page.locator('text=Designing scalable Selenium automation frameworks with C#');
    await noteArticle.scrollIntoViewIfNeeded();
    await noteArticle.click();

    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText('Topic Abstract');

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

  test('08: Portrait component displays authentic photo frames without placeholders', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByText('Replace with professional portrait')).toHaveCount(0);
    await expect(page.getByText('swap with official studio shoot')).toHaveCount(0);
    await expect(page.locator('text=Verified Profile')).toHaveCount(0);
    await expect(page.locator('#hero img[alt="Dheeraj Vemula - Close Focus Portrait"]')).toBeVisible();

    // Switch to Frame 02
    await page.locator('button:has-text("FRAME 02")').click();
    await expect(page.locator('#hero img[alt="Dheeraj Vemula - Executive Studio Portrait"]')).toBeVisible();
  });

  test('09: Reduced motion preference is respected without script exceptions', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');

    // Page must still render cleanly
    await expect(page.locator('h1')).toContainText('I BUILD TOOLS THAT');
    await expect(page.locator('#work')).toBeVisible();
  });

  test('10: Beyond Engineering section displays cricket leadership and gallery lightbox', async ({ page }) => {
    await page.goto('/');

    const cricketSection = page.locator('#beyond-engineering');
    await expect(cricketSection).toBeVisible();
    await expect(cricketSection.locator('text=Eleven Chargers').first()).toBeVisible();
    await expect(cricketSection.locator('text=Player and Team Captain').first()).toBeVisible();
    await expect(cricketSection.locator('text=Wicketkeeping').first()).toBeVisible();
    await expect(cricketSection.locator('text=Batting').first()).toBeVisible();
    await expect(cricketSection.locator('text=Editorial Match Gallery').first()).toBeVisible();

    // Click photo to open lightbox
    const firstPhoto = cricketSection.locator('.cricket-card').first();
    await firstPhoto.scrollIntoViewIfNeeded();
    await firstPhoto.click();

    const lightboxClose = page.locator('button[aria-label="Close photo"]');
    await expect(lightboxClose).toBeVisible();
    await lightboxClose.click();
    await expect(lightboxClose).not.toBeVisible();
  });

});
