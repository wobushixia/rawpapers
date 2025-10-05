export interface DataProps {
  description: string;
  title: string;
  author: string;
  date: string;
}

export interface ArticleProps extends DataProps {
  content: string,
  filename: string,
  id: number
}

export interface WriterProps {
  name: string,
  description: string,
  badges: string[]
}