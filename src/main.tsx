import React from 'react'
import ReactDOM from 'react-dom/client'
import App from '@/app'

// Tauri/WebKitGTK fix: the mouse wheel does not scroll the page unless
// the document/body is explicitly scrolled. We forward every wheel event
// to window.scrollBy so the native scroll bar works as expected.
document.addEventListener(
    'wheel',
    (e) => {
        // Only act when no scrollable child element is consuming the event
        const target = e.target as HTMLElement
        const isInsideScrollable = target.closest(
            '[data-radix-scroll-area-viewport], [data-overlayscrollbars-viewport], .overflow-y-auto, .overflow-y-scroll, .overflow-auto, .overflow-scroll'
        )
        if (!isInsideScrollable) {
            window.scrollBy({
                top: e.deltaY,
                left: e.deltaX,
                behavior: 'instant'
            })
        }
    },
    { passive: true }
)

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
)
