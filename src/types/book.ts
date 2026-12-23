export interface Book {
  id: number;
  title: string;
  genre: string;
  pages: number;
  read: boolean;
}

export type BookFormData = Pick<Book, 'title' | 'genre' | 'pages'>;
