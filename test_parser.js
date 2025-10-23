// Test the variable parser functionality
const parseVariablesCode = `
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
`;

console.log("Variable Parser Implementation:");
console.log("================================");
console.log("");
console.log("Supported syntax patterns:");
console.log("1. {{name}} → defaults to 'short' type");
console.log("2. {{short::name}} → explicit short type");
console.log("3. {{long::description}} → long type");
console.log("");
console.log("Regex pattern used: /\\{\\{((?:short|long)::)?([^}]+)\\}\\}/g");
console.log("");
console.log("Test cases that should work:");
console.log('- Template: "Hello {{name}}" → [{name: "name", type: "short"}]');
console.log('- Template: "Hello {{short::name}}" → [{name: "name", type: "short"}]');
console.log('- Template: "{{long::message}}" → [{name: "message", type: "long"}]');
console.log('- Template: "Hello {{name}}, topic: {{topic}}, msg: {{long::message}}" → [');
console.log('    {name: "name", type: "short"},');
console.log('    {name: "topic", type: "short"},');
console.log('    {name: "message", type: "long"}');
console.log('  ]');
