import { expect, test } from '@playwright/test'

for (const viewport of [{ name: 'desktop', width: 1440, height: 1000 }, { name: 'mobile', width: 390, height: 844 }]) {
  test(`muestra el curso y su detalle en ${viewport.name}`, async ({ page }) => {
    await page.setViewportSize({ width: viewport.width, height: viewport.height })
    await page.goto('/cursos/desarrollo-de-software-con-ia')

    await expect(page.getByRole('heading', { level: 1, name: 'Desarrollo de Software con IA' })).toBeVisible()
    await expect(page.getByText('Módulo 1: Desarrollo de aplicaciones con inteligencia artificial')).toBeVisible()
    await expect(page.getByText('Semana 1: Introducción al desarrollo de software con IA')).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Proyectos que desarrollarás' })).toBeVisible()
    await expect(page.getByText('¿Necesito haber llevado Python Nivel 1?')).toBeVisible()
    await expect(page.getByRole('link', { name: 'Inscribirme' })).toHaveAttribute('href', '/inscripcion/desarrollo-de-software-con-ia')
  })
}

test('aparece inmediatamente después de Lógica de Programación en Fundamentos', async ({ page }) => {
  await page.goto('/#cursos')
  const fundamentals = page.locator('section[aria-labelledby="category-fundamentos"]')
  const hrefs = await fundamentals.locator('a').evaluateAll(links => links.map(link => link.getAttribute('href')))
  const logicIndex = hrefs.indexOf('/cursos/logica-de-programacion')
  expect(logicIndex).toBeGreaterThanOrEqual(0)
  expect(hrefs[logicIndex + 1]).toBe('/cursos/desarrollo-de-software-con-ia')
})
