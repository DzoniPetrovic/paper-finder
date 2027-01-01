import { expect, test } from 'vitest'
import { renderPage } from './ui.ts'

test('the page shows the title "Paper Finder"', () => {
  expect(renderPage()).toBe('<h1>Paper Finder</h1>')
})
