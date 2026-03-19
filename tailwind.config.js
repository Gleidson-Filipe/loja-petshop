/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  prefix: "",
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        "surface-page": "#F8FAFC",
        "surface-section-alt": "#FFFFFF",
        "surface-card": "#FFFFFF",
        "surface-elevated": "#FFFFFF",
        "text-primary": "#1F2937",
        "text-secondary": "#4B5563",
        "text-muted": "#6B7280",
        "text-on-accent": "#FFFFFF",
        "accent-primary": "#4F9CF9",
        "accent-orange": "#FF7A59",
        "accent-yellow": "#FFD166",
        "status-success": "#10B981"
      },
      animation: {
        'ping-slow': 'ping 3s cubic-bezier(0, 0, 0.2, 1) infinite',
        'shimmer': 'shimmer 1.5s infinite',
      },
      keyframes: {
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        }
      },
      fontFamily: {
        display: ['ui-serif', 'Georgia', 'serif'],
        body: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        "card": "24px",
        "button": "9999px",
        "badge": "16px",
      },
      boxShadow: {
        "card": "0 10px 40px -10px rgba(0,0,0,0.08)",
        "nav": "0 4px 20px rgba(0,0,0,0.05)",
        "float": "0 20px 40px -10px rgba(79,156,249,0.3)"
      }
    },
  },
  plugins: [],
}
