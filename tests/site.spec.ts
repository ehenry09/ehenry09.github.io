import { expect, test } from '@playwright/test'

const posts = [
  { slug: 'squash-all-commits-on-feature-branch', heading: 'The Process', code: 'git checkout feature-branch' },
  { slug: 'what-hitchhikers-taught-me-about-ml', heading: 'The Importance of Problem Definition' },
  { slug: 'random-forest-with-h2o', heading: 'Implementation with H2O', code: 'library(h2o)' },
]

test('exports the home, about, and blog index with working post links', async ({ page, request }) => {
  for (const path of ['/', '/about/']) {
    expect((await request.get(path)).status()).toBe(200)
  }
  await page.goto('/blog/')
  await expect(page.getByRole('link', { name: 'Blog', exact: true })).toHaveAttribute('aria-current', 'page')
  for (const { slug } of posts) {
    await expect(page.locator(`main a[href="/blog/${slug}/"]`).first()).toBeVisible()
  }
  expect((await request.get('/blog/missing-post/')).status()).toBe(404)
})

for (const { slug, heading, code } of posts) {
  test(`renders Markdown and preserves the old URL for ${slug}`, async ({ page }) => {
    await page.goto(`/${slug}/`)
    await expect(page).toHaveURL(`/blog/${slug}/`)
    const article = page.locator('article')
    await expect(article.getByRole('heading', { level: 2, name: new RegExp(heading) })).toBeVisible()
    await expect(article.locator('.prose-custom p').first()).toBeVisible()
    await expect(article.locator('li').first()).toBeVisible()
    if (code) {
      await expect(article.locator('pre code').filter({ hasText: code })).toBeVisible()
    }
  })
}

test('searches article content, combines tags, and clears filters', async ({ page }) => {
  await page.goto('/blog/')
  const articles = page.locator('article')
  const search = page.getByRole('searchbox', { name: 'Search posts' })
  await expect(articles).toHaveCount(3)
  await search.fill('  deep THOUGHT  ')
  await expect(articles).toHaveCount(1)
  await expect(articles.first()).toContainText('Hitchhiker')
  const tag = page.getByRole('button', { name: 'H2O', exact: true })
  await tag.click()
  await expect(tag).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByText('No posts found')).toBeVisible()
  await page.getByRole('button', { name: 'Clear filters' }).click()
  await expect(search).toHaveValue('')
  await expect(articles).toHaveCount(3)
  await page.getByRole('button', { name: 'Machine Learning', exact: true }).click()
  await expect(articles).toHaveCount(2)
  await tag.click()
  await expect(articles).toHaveCount(1)
  await expect(articles.first()).toContainText('Random Forest with H2O')
})

test('mobile navigation announces its state and closes after navigation', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  const toggle = page.getByRole('button', { name: 'Main menu' })
  await expect(toggle).toHaveAttribute('aria-expanded', 'false')
  await toggle.click()
  await expect(toggle).toHaveAttribute('aria-expanded', 'true')
  await page.getByRole('link', { name: 'About', exact: true }).click()
  await expect(page).toHaveURL('/about/')
  await expect(toggle).toHaveAttribute('aria-expanded', 'false')
})
