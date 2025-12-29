/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                'mono': ['"Share Tech Mono"', 'monospace'],
            },
            colors: {
                'cyber-black': '#0a0a0a',
                'cyber-amber': '#ffcc00',
                'cyber-amber-dim': '#b38f00',
                'cyber-grid': '#ffcc0033', // amber with opacity
            },
            backgroundImage: {
                'grid-pattern': "linear-gradient(to right, #ffcc0033 1px, transparent 1px), linear-gradient(to bottom, #ffcc0033 1px, transparent 1px)",
            },
            animation: {
                'scanline': 'scanline 8s linear infinite',
                'flicker': 'flicker 0.15s infinite',
            },
            keyframes: {
                scanline: {
                    '0%': { transform: 'translateY(-100%)' },
                    '100%': { transform: 'translateY(100%)' },
                },
                flicker: {
                    '0%, 100%': { opacity: '1' },
                    '50%': { opacity: '0.95' },
                }
            }
        },
    },
    plugins: [],
}
