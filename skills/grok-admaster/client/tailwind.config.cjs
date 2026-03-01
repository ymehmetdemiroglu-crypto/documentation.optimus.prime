/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                cyber: {
                    black: '#0a0a0a',
                    dark: '#111111',
                    darker: '#1a1a1a',
                    cyan: '#00f0ff',
                    blue: '#0066ff',
                    lime: '#00ff88',
                    purple: '#9d00ff',
                    red: '#ff0055',
                }
            },
            boxShadow: {
                'neon-cyan': '0 0 20px rgba(0, 240, 255, 0.3)',
                'neon-blue': '0 0 20px rgba(0, 102, 255, 0.3)',
                'neon-lime': '0 0 20px rgba(0, 255, 136, 0.3)',
            },
            animation: {
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'glow': 'glow 2s ease-in-out infinite alternate',
            },
            keyframes: {
                glow: {
                    '0%': { boxShadow: '0 0 5px rgba(0, 240, 255, 0.2)' },
                    '100%': { boxShadow: '0 0 20px rgba(0, 240, 255, 0.6)' },
                }
            }
        },
    },
    plugins: [],
}
