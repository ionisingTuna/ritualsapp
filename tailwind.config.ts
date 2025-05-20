
import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				// Standardized color palette
				"neon-orange": "#FF7A45", // Standard orange
				"deep-black": "#121212", // Standard dark background
				"light-orange": "#FFA375", // Lighter orange for hover states
				"dark-orange": "#E05A20", // Darker orange for active states
				"subtle-gray": "#2A2A2A", // Subtle gray for UI elements
			},
			fontFamily: {
				sans: ["Inter", "system-ui", "sans-serif"],
				mono: ["JetBrains Mono", "Menlo", "Monaco", "Courier New", "monospace"],
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			animation: {
				"shape-change": "150ms linear",
				"fade-in": "fadeIn 0.5s ease-out forwards",
				"pulse": "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
				"progress-fill": "progress-fill 1s ease-out forwards",
				"accordion-down": "accordion-down 0.2s ease-out",
				"accordion-up": "accordion-up 0.2s ease-out",
				"glow": "glow 2s ease-in-out infinite alternate",
			},
			keyframes: {
				"accordion-down": {
					from: { height: "0" },
					to: { height: "var(--radix-accordion-content-height)" },
				},
				"accordion-up": {
					from: { height: "var(--radix-accordion-content-height)" },
					to: { height: "0" },
				},
				fadeIn: {
					from: { opacity: "0" },
					to: { opacity: "1" },
				},
				pulse: {
					"0%, 100%": { opacity: "1" },
					"50%": { opacity: "0.5" },
				},
				"progress-fill": {
					from: { width: "0" },
					to: { width: "100%" },
				},
				"glow": {
					"0%": { 
						textShadow: "0 0 3px rgba(255, 122, 69, 0.3), 0 0 5px rgba(255, 122, 69, 0.2)",
						boxShadow: "0 0 3px rgba(255, 122, 69, 0.3)" 
					},
					"100%": { 
						textShadow: "0 0 6px rgba(255, 122, 69, 0.4), 0 0 10px rgba(255, 122, 69, 0.3)",
						boxShadow: "0 0 6px rgba(255, 122, 69, 0.4)" 
					},
				},
			},
			backgroundImage: {
				"gradient-primary": "linear-gradient(to right, #FF7A45, #FFA375)",
			},
		}
	},
	plugins: [require("tailwindcss-animate")],
} satisfies Config;
