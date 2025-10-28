// import { zIndexContant } from './src/constants/zIndex';

const { BatteryLow } = require('lucide-react');

/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ["class"],
    content: ["./src/**/*.{js,ts,jsx,tsx}"],
  
  theme: {
  	extend: {
  		boxShadow: {
  			custom: '0px 3px 8px rgba(0, 0, 0, 0.24)',
  			'custom-lg': 'rgba(50, 50, 93, 0.25) 0px 6px 12px -2px, rgba(0, 0, 0, 0.3) 0px 3px 7px -3px'
  		},
		colors: {
			// Couleurs personnalisées selon la maquette
			primary: '#00553E',        // COLOR 3 - Vert foncé (boutons, accents)
			secondary: '#000000',      // COLOR 2 - Noir (texte)
			neutral: '#F3F3F2',        // COLOR 1 - Blanc cassé
			muted: '#BDBDBD',         
			dark: '#000000',
			light: '#DCEFE9',         // COLOR 4 - Vert très clair
			medium: '#D1E2DD',        // COLOR 5 - Vert clair/gris-vert
			
			// Couleurs CSS variables pour les composants UI
			background: 'hsl(var(--background))',
			foreground: 'hsl(var(--foreground))',
			card: {
				DEFAULT: 'hsl(var(--card))',
				foreground: 'hsl(var(--card-foreground))'
			},
			popover: {
				DEFAULT: 'hsl(var(--popover))',
				foreground: 'hsl(var(--popover-foreground))'
			},
			destructive: {
				DEFAULT: 'hsl(var(--destructive))',
				foreground: 'hsl(var(--destructive-foreground))'
			},
			border: 'hsl(var(--border))',
			input: 'hsl(var(--input))',
			ring: 'hsl(var(--ring))',
			chart: {
				'1': 'hsl(var(--chart-1))',
				'2': 'hsl(var(--chart-2))',
				'3': 'hsl(var(--chart-3))',
				'4': 'hsl(var(--chart-4))',
				'5': 'hsl(var(--chart-5))'
			}
		},
		fontFamily: {
  			barlow: [
  				'Barlow"',
  				'sans-serif'
  			]
  		},
  		fontWeight: {
  			thin: 100,
  			extralight: 200,
  			light: 300,
  			normal: 400,
  			medium: 500,
  			semibold: 600,
  			bold: 700,
  			extrabold: 800
  		},
  		fontSize: {
  			xxs: '0.625rem'
  		},
  		screens: {
  			'mobile-s': '320px',
  			'mobile-m': '375px',
  			'mobile-l': '425px',
  			tablet: '768px',
  			laptop: '1024px',
  			'laptop-l': '1440px',
  			desktop: '1920px',
  			'4k-screen': '2560px'
  		},
  		height: {
  			'900': '900px'
  		},
  		zIndex: {
  			navbar: 1000
  		},
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		}
  	},
  	plugins: []
  },
    plugins: [
		require("tailwindcss-animate"),
		// require('tailwind-scrollbar')({ nocompatible: true })
	]
};
