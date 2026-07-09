export interface Presentation {
  id: string;
  title: string;
  subtitle: string;
  author: string;
  role: string;
  duration: string;
  category: string;
  tags: string[];
  lastModified: string;
  slideCount: number;
  slides: Slide[];
}

export interface Slide {
  id: string;
  type: 'hero' | 'problem' | 'features' | 'charts' | 'prompt-toggle' | 'terminal' | 'cta';
  title: string;
  subtitle?: string;
  // Specific properties based on type
  features?: FeatureItem[];
  demographics?: DemographicsData[];
  velocityData?: VelocityDataPoint[];
  prompts?: PromptToggleData;
  terminalData?: TerminalCommand[];
  ctaData?: CtaData;
}

export interface FeatureItem {
  icon: string;
  title: string;
  description: string;
}

export interface DemographicsData {
  level: string;
  timeSaved: number;
  label: string;
}

export interface VelocityDataPoint {
  week: number;
  traditional: number;
  claudeCode: number;
}

export interface PromptToggleData {
  bad: {
    title: string;
    prompt: string;
    feedback: string;
  };
  good: {
    title: string;
    prompt: string;
    feedback: string;
    highlights: string[];
  };
}

export interface TerminalCommand {
  command: string;
  output: string[];
  fileModified?: string;
  fileContent?: string;
}

export interface CtaData {
  primaryBtnText: string;
  secondaryBtnText: string;
  steps: {
    title: string;
    description: string;
  }[];
}
