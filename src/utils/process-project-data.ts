import { orderBy } from "es-toolkit";
import type { Category, RawProject } from "~/schema";

function getSortedProjects(projectsBySlug: Map<string, RawProject>) {
  return orderBy(Array.from(projectsBySlug.values()), ["delta"], ["desc"]);
}

export function hasOneOfTags(project: RawProject, tags: string[]) {
  return tags.some((tag) => project.tags.includes(tag));
}

function isMatchingTag(category: Category, project: RawProject) {
  const hasIncludedTag = hasOneOfTags(project, category.tags || [category.key]);
  const hasExcludedTag = hasOneOfTags(project, category.excludedTags || []);

  return hasIncludedTag && !hasExcludedTag;
}

function filterByTag(sortedProjects: RawProject[], category: Category) {
  const { key, excluded, count } = category;
  const isMatching = (project: RawProject) => {
    if (key === "all") {
      const excludedTags = [
        "learning",
        "meta",
        ...(category.excludedTags || []),
      ];
      return !hasOneOfTags(project, excludedTags);
    }
    return isMatchingTag(category, project);
  };

  const isExcluded = (project: RawProject) =>
    excluded && excluded.includes(project.slug);
  return sortedProjects
    .filter((project) => isMatching(project) && !isExcluded(project))
    .slice(0, count);
}

function getProjectsByTag(
  sortedProjects: RawProject[],
  categories: Category[],
) {
  return categories.reduce(
    (result, category) =>
      Object.assign({}, result, {
        [category.key]: filterByTag(sortedProjects, category),
      }),
    {},
  );
}

export function getProjectsBySlug(projects: RawProject[]) {
  const map = new Map<string, RawProject>();
  projects.forEach((project) => {
    map.set(project.overrideSlugInComments || project.slug, project);
  });
  return map;
}

export function processProjectData(
  projectData: RawProject[],
  categories: Category[],
) {
  const projectsBySlug = getProjectsBySlug(projectData);
  const sorted = getSortedProjects(projectsBySlug);
  const projectsByTag = getProjectsByTag(sorted, categories);

  return {
    projectsByTag,
    projectsBySlug,
  };
}
