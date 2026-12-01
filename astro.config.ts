import starlight from "@astrojs/starlight";
import { defineConfig, fontProviders } from "astro/config";
import Caddyfile from "./src/assets/caddyfile.tmLanguage.json";

const starlightConfig = starlight({
	title: "liwan",
	favicon: "/favicon.svg",
	head: [
		{
			tag: "link",
			attrs: {
				rel: "icon",
				href: "/favicon.svg",
				type: "image/svg+xml",
			},
		},
		{
			tag: "link",
			attrs: {
				rel: "icon",
				href: "/favicon.ico",
				sizes: "any",
			},
		},
	],
	expressiveCode: {
		themes: ["dracula", "github-light"],
		useStarlightUiThemeColors: true,
		customizeTheme(theme) {
			if (theme.type !== "light") return;
			const codeBackground = "#fff";
			theme.bg = codeBackground;
			theme.colors["editor.background"] = codeBackground;
			theme.colors["titleBar.activeBackground"] = codeBackground;
			Object.assign(theme.styleOverrides.frames ?? {}, {
				editorBackground: codeBackground,
				terminalBackground: codeBackground,
				editorActiveTabBackground: codeBackground,
			});
		},
		styleOverrides: {
			borderRadius: "0.6rem",
			borderColor: "var(--sl-color-hairline)",
			codeLineHeight: "1.55",
			frames: {
				editorTabBarBackground:
					"light-dark(#e8ebf3, color-mix(in srgb, var(--sl-color-bg-nav), var(--sl-color-bg) 35%))",
				editorTabBarBorderBottomColor: "var(--sl-color-hairline)",
				editorActiveTabBorderColor: "var(--sl-color-hairline)",
				editorActiveTabIndicatorHeight: "0px",
				editorTabsMarginInlineStart: "0.5rem",
				editorTabsMarginBlockStart: "0.375rem",
				editorTabBorderRadius: "0.375rem",
				inlineButtonBackgroundHoverOrFocusOpacity: "0.09",
				inlineButtonBackgroundActiveOpacity: "0.16",
				inlineButtonBorderOpacity: "0",
			},
		},
	},
	customCss: ["./src/styles/custom.css"],
	description: "Self-hosted, privacy-first web analytics.",
	routeMiddleware: "./src/route-middleware.ts",
	credits: false,
	social: [
		{
			icon: "github",
			label: "GitHub",
			href: "https://github.com/explodingcamera/liwan",
		},
	],
	components: {
		Footer: "./src/components/Footer.astro",
		Head: "./src/components/Head.astro",
		Header: "./src/components/Header.astro",
		PageFrame: "./src/components/PageFrame.astro",
		Sidebar: "./src/components/Sidebar.astro",
		SiteTitle: "./src/components/SiteTitle.astro",
		SocialIcons: "./src/components/SocialIcons.astro",
		ThemeSelect: "./src/components/ThemeSelect.astro",
	},
	sidebar: [
		{
			label: "Installation",
			items: [
				{
					label: "Getting Started",
					slug: "getting-started",
				},
				{
					label: "Single Binary",
					slug: "install/binary",
				},
				{
					label: "Docker",
					slug: "install/docker",
				},
				{
					label: "Docker Compose",
					slug: "install/docker-compose",
				},
			],
		},
		{
			label: "Guides",
			items: [{ autogenerate: { directory: "guides" } }],
		},
		{
			label: "Reference",
			items: [
				{ autogenerate: { directory: "reference" } },
				{ label: "Collected Data", slug: "collected-data" },
			],
		},
		{
			label: "Client Libraries",
			items: [
				{ label: "Browser tracker", link: "https://www.npmjs.com/package/@liwan.dev/tracker" },
				{ label: "JavaScript API client", link: "https://www.npmjs.com/package/@liwan.dev/api" },
				{ label: "Rust API client", link: "https://crates.io/crates/liwan-api" },
			],
		},
		// {
		// 	label: "Comparison",
		// 	slug: "comparison",
		// },
	],
});

// https://astro.build/config
export default defineConfig({
	site: "https://liwan.dev",
	prefetch: {
		prefetchAll: true,
		defaultStrategy: "hover",
	},
	fonts: [
		{
			provider: fontProviders.fontsource(),
			name: "Google Sans Flex",
			cssVariable: "--font-google-sans-flex",
			weights: ["400 700"],
			styles: ["normal"],
			subsets: ["latin", "latin-ext"],
		},
		{
			provider: fontProviders.fontsource(),
			name: "JetBrains Mono",
			cssVariable: "--font-jetbrains-mono",
			fallbacks: ["ui-monospace", "monospace"],
			weights: ["400 700"],
			styles: ["normal"],
			subsets: ["latin", "latin-ext"],
		},
	],
	markdown: {
		shikiConfig: {
			// biome-ignore lint/suspicious/noExplicitAny: Type is correct
			langs: [Caddyfile as any],
		},
	},
	integrations: [starlightConfig],
});
