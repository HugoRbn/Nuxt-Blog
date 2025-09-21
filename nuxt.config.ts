// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
	modules: ["@nuxt/eslint", "@pinia/nuxt"],
	devtools: { enabled: true },
	css: ["@/assets/app.css"],
	compatibilityDate: "2025-07-15",
	vite: {
		plugins: [tailwindcss()],
	},

	eslint: {
		config: {
			stylistic: {
				semi: true,
				quotes: "double",
				commaDangle: "always-multiline",
				indent: "tab",
			},
		},
	},
});
