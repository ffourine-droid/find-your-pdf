
export type BookType = 'pdf' | 'audio';

export interface Book {
  id: string;
  title: string;
  author: string;
  type: BookType;
  fileSize: string;
  dateAdded: string;
  summary?: string;
  category?: string;
  coverImage?: string;
  driveLink?: string;
  tags: string[];
}

export interface LibraryState {
  books: Book[];
  isLoading: boolean;
  searchQuery: string;
  activeFilter: 'all' | 'pdf' | 'audio';
}
