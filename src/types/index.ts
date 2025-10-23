export interface Variable {
  name: string;
  type: 'short' | 'long';
}

export interface Snippet {
  id: string;
  name: string;
  template: string;
  variables: Variable[];
  createdAt: number;
  updatedAt: number;
}

export type VariableValues = Record<string, string>;
