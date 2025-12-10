export enum PaperType {
  Plain = 'plain',
  Lined = 'lined',
  Grid = 'grid',
  Dotted = 'dotted',
  Kraft = 'kraft'
}

export enum ElementType {
  Title = 'title',
  Heading = 'heading',
  Subheading = 'subheading',
  Paragraph = 'paragraph',
  BulletList = 'bullet-list',
  Quote = 'quote',
  ImagePlaceholder = 'image-placeholder',
  Sticker = 'sticker',
  Divider = 'divider'
}

export enum FontFamily {
  Handwritten1 = 'Indie Flower',
  Handwritten2 = 'Patrick Hand',
  Handwritten3 = 'Architects Daughter',
  Marker = 'Permanent Marker',
  Cursive = 'Shadows Into Light'
}

export interface PageElement {
  id: string;
  type: ElementType;
  content: string;
  textColor: string;
  highlighterColor?: string;
  backgroundColor?: string;
  fontFamily: FontFamily | string;
  fontSize: number; // relative size 1-5
  alignment: 'left' | 'center' | 'right';
  rotation?: number; // degrees for stickers/doodles
}

export interface BorderDesign {
  hasBorder: boolean;
  style: 'solid' | 'dashed' | 'dotted' | 'double' | 'hand-drawn';
  color: string;
  thickness: 'thin' | 'medium' | 'thick';
}

export interface PageLayout {
  topic: string;
  paperType: PaperType;
  paperColor: string;
  borderDesign?: BorderDesign;
  elements: PageElement[];
  summary: string; // A short explanation of the design choice
}