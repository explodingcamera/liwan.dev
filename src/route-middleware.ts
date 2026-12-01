import { defineRouteMiddleware } from "@astrojs/starlight/route-data";
import { getReleases } from "./changelog";

// Populate the changelog's table of contents during static prerendering.
export const onRequest = defineRouteMiddleware(async ({ locals }, next) => {
	const { id, toc } = locals.starlightRoute;
	if (id === "reference/changelog" && toc) {
		for (const { version } of await getReleases()) {
			toc.items.push({ depth: 2, slug: version, text: version, children: [] });
		}
	}
	await next();
});
