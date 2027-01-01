import { renderPage } from './ui.ts'

document.querySelector<HTMLDivElement>('#app')!.innerHTML = renderPage()
