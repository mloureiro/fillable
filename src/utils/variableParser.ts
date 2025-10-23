import type { Variable } from '../types';

/**
 * Parses variables from a template string.
 * Supports two formats:
 * - {{name}} - defaults to 'short' type
 * - {{short::name}} or {{long::name}} - explicit type
 */
export function parseVariables(template: string): Variable[] {
  const regex = /\{\{((?:short|long)::)?([^}]+)\}\}/g;
  const variables: Variable[] = [];
  const seen = new Set<string>();

  let match;
  while ((match = regex.exec(template)) !== null) {
    const typePrefix = match[1];
    const name = match[2].trim();

    // Skip if we've already seen this variable
    if (seen.has(name)) continue;
    seen.add(name);

    // Determine type: explicit or default to 'short'
    const type: 'short' | 'long' = typePrefix
      ? (typePrefix.replace('::', '') as 'short' | 'long')
      : 'short';

    variables.push({ name, type });
  }

  return variables;
}

/**
 * Replaces variables in a template with provided values.
 * Empty values are replaced with empty string.
 */
export function replaceVariables(
  template: string,
  values: Record<string, string>
): string {
  return template.replace(
    /\{\{(?:(?:short|long)::)?([^}]+)\}\}/g,
    (_, name) => values[name.trim()] || ''
  );
}

/**
 * Replaces variables for preview display.
 * Empty values show the raw variable syntax.
 */
export function replaceVariablesForPreview(
  template: string,
  values: Record<string, string>
): string {
  return template.replace(
    /(\{\{(?:(?:short|long)::)?([^}]+)\}\})/g,
    (match, fullMatch, name) => {
      const trimmedName = name.trim();
      const value = values[trimmedName];
      // If empty or undefined, show the raw variable syntax
      return value ? value : fullMatch;
    }
  );
}

/**
 * Segments for inline rendering: alternating text and variables
 */
export type Segment =
  | { type: 'text'; content: string }
  | { type: 'variable'; variable: Variable };

/**
 * Parses template into segments for inline rendering.
 */
export function parseSegments(template: string, variables: Variable[]): Segment[] {
  const segments: Segment[] = [];
  const regex = /\{\{((?:short|long)::)?([^}]+)\}\}/g;

  let lastIndex = 0;
  let match;

  while ((match = regex.exec(template)) !== null) {
    // Add text before this variable
    if (match.index > lastIndex) {
      const text = template.slice(lastIndex, match.index);
      segments.push({ type: 'text', content: text });
    }

    // Add the variable
    const name = match[2].trim();
    const variable = variables.find(v => v.name === name);
    if (variable) {
      segments.push({ type: 'variable', variable });
    }

    lastIndex = regex.lastIndex;
  }

  // Add remaining text
  if (lastIndex < template.length) {
    segments.push({ type: 'text', content: template.slice(lastIndex) });
  }

  return segments;
}
