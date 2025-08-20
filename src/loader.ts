// src/loader.ts
let loaded = false

export function loadLocalScript(): void {
    if (loaded || typeof window === 'undefined') return
    loaded = true

    // Webpack/Vite raw import
    // @ts-ignore
    import('./assets/email-builder.min.js?raw').then((mod) => {
        const script = document.createElement('script')
        script.textContent = mod.default
        document.head.appendChild(script)
    })
}