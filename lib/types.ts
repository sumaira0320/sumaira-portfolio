export type EntityValue =
  | string
  | number
  | boolean
  | null
  | undefined
  | string[]
  | EntityRecord
  | EntityRecord[]
  | SectionRecord;

export interface EntityRecord {
  [key: string]: EntityValue;
}

export interface SectionRecord {
  tagline?: string;
  title?: string;
  heroDescription?: string;
  [key: string]: EntityValue;
}
