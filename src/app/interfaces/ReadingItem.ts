import { Tag } from './Tag';
import { Author } from './Author';

export interface ReadingItem {
  id: number;
  title: string;
  subtitle: string;
  type: string;
  year_published: number;
  created_at: string;
  updated_at: string;
  status: string;
  tags: Tag[];
  authors: Author[];
}
