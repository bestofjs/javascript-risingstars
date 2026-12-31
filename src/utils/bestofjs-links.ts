import type { Category, Pill, Tag } from "~/schema";

const UTM_SOURCE = "utm_source=risingstars";

// Tags that no longer exist on Best of JS or have 0 active projects
const TAGS_WITHOUT_LIVE_RANKING = new Set([
  "isomorphic",
  "node.js",
  "auto",
  "api-wrapper",
  "ai-agents",
  "flux",
  "api",
  "prerender",
]);

export type TagLink = {
  code: string;
  name: string;
  url: string;
};

export function getBestOfJsTrendingUrl() {
  return `https://bestofjs.org/projects?sort=monthly&${UTM_SOURCE}`;
}

export function getBestOfJsMonthlyRankingsUrl() {
  return `https://bestofjs.org/rankings/monthly?${UTM_SOURCE}`;
}

export function getBestOfJsTagUrl(code: string) {
  return `https://bestofjs.org/projects?tags=${encodeURIComponent(code)}&sort=monthly&${UTM_SOURCE}`;
}

export function getTagsByCode(tags: Tag[]): Map<string, string> {
  return new Map(tags.map((tag) => [tag.code, tag.name]));
}

export function getProjectTagLinks(
  tagCodes: string[],
  tagsByCode: Map<string, string>,
): TagLink[] {
  return tagCodes
    .filter((code) => !TAGS_WITHOUT_LIVE_RANKING.has(code))
    .map((code) => ({
      code,
      name: tagsByCode.get(code) ?? code,
      url: getBestOfJsTagUrl(code),
    }));
}

export function getCategoryTagLink(
  category: Category,
  tagsByCode: Map<string, string>,
): TagLink | undefined {
  if (category.key === "all") {
    return undefined;
  }
  // One outbound link per category. Prefer an explicit override, then the
  // category key itself when it is a tag used in this edition (react, ai,
  // build...), otherwise the first of the category's tags (state for
  // statemanagement). The ranking itself keeps matching any of its tags.
  const candidates = category.bestOfJsTags
    ? category.bestOfJsTags
    : [...new Set([category.key, ...(category.tags ?? [])])];
  const code = candidates.find(
    (candidate) =>
      !TAGS_WITHOUT_LIVE_RANKING.has(candidate) &&
      (category.bestOfJsTags ? true : tagsByCode.has(candidate)),
  );
  if (!code) {
    return undefined;
  }
  return {
    code,
    name: tagsByCode.get(code) ?? code,
    url: getBestOfJsTagUrl(code),
  };
}

export function getPillTagLink(
  pill: Pill,
  tagsByCode: Map<string, string>,
): TagLink | undefined {
  const code = pill.tags.find(
    (candidate) => !TAGS_WITHOUT_LIVE_RANKING.has(candidate),
  );
  if (!code) {
    return undefined;
  }
  return {
    code,
    name: tagsByCode.get(code) ?? code,
    url: getBestOfJsTagUrl(code),
  };
}
