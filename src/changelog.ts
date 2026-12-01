import { parse } from "marked";

let releases: ReturnType<typeof fetchReleases> | undefined;

export function getReleases() {
	releases ??= fetchReleases();
	return releases;
}

async function fetchReleases() {
	const response = await fetch(
		"https://raw.githubusercontent.com/explodingcamera/liwan/refs/heads/main/CHANGELOG.md",
	);
	if (!response.ok) throw new Error(`Failed to fetch changelog (${response.status})`);

	const markdown = await response.text();
	return markdown.split(/(?=^## )/m).flatMap((section) => {
		const [heading, ...body] = section.split("\n");
		const release = heading.match(/^## \[(v[^\]]+)\] - (\d{4}-\d{2}-\d{2})\s*$/);
		if (!release) return [];

		const [, version, date] = release;
		return [{ version, date, html: parse(body.join("\n"), { async: false }) }];
	});
}
