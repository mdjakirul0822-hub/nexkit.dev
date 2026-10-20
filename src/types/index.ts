export type ToolCategory = 
  | 'all'
  | 'ai-schemas'
  | 'web-devops'
  | 'css-design'
  | 'security-code';

export interface MicroTool {
  id: string;
  name: string;
  tagline: string;
  category: 'ai-schemas' | 'web-devops' | 'css-design' | 'security-code';
  badge?: string;
  iconName: string;
  keywords: string[];
  description: string;
  isPopular?: boolean;
  isNew?: boolean;
}

export interface PipelineState {
  rawJson: string;
  typescript: string;
  zodSchema: string;
  mockData: string;
}
