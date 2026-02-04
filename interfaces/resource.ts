export type ResourceType = 'powerpoint' | 'pdf' | 'word' | 'excel' | 'vscode' | 'keynote' | 'numbers' | 'pages';

export interface Resource {
  id: string;
  title: {
    en: string;
    zh: string;
  };
  description: {
    en: string;
    zh: string;
  };
  type: ResourceType;
  url: string;
}
