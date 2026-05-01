/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	darkMode: 'class',
	theme: {
		extend: {
			colors: {
				backgroundMain: 'rgba(255,0,182,.15)',
				primary: '#b3b3ff',
				secondary: '#E8D3EE',
				terciary: '#9945B0',
			},
			spacing: {
				generalWidth: '920px', 
				headerHg: '80px',
			},
			scrollMargin:{
				'headergMargin':'6rem',
			}
		},
	},
	plugins: [],
}




