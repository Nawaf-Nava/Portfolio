export type ToolCategory = "my-tools" | "modified" | "used";

export interface TerminalTool {
  slug: string;
  name: string;
  shortDescription: string;
  category: ToolCategory;
  ownership: string;
  coverImage?: string;
  sourceUrl?: string;
  repositoryUrl?: string;
  readme: string;
}

/**
 * Verified tool records live here.
 * Keep this list empty until each tool's name, category, source, cover, and README
 * have been confirmed. The detail route is ready to render records added here.
 */
export const terminalTools: TerminalTool[] = [];

export function getTerminalTool(slug: string): TerminalTool | undefined {
  return terminalTools.find((tool) => tool.slug === slug);
}
