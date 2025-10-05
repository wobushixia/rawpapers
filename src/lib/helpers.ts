import { ArticleProps, DataProps } from "@/models/props";
import fs from "fs";
import matter from "gray-matter";
import path from "path";

export const articleApiPath = "src/content";

export async function getAllArticleFilenames() {
  return fs.readdirSync(path.join(process.cwd(), articleApiPath));
}

export async function getAllArticles(): Promise<ArticleProps[]> {
  const filenames = await getAllArticleFilenames();

  const articles = await Promise.all(
    filenames.map(async (filename, index) => {
      const filePath = `${articleApiPath}/${filename}`;
      const source = await fs.promises.readFile(filePath, "utf-8");
      const { data, content } = matter(source);

      return {
        filename,
        ...(data as DataProps),
        content,
        id: index,
      };
    })
  );

  return articles;
}

export async function getArticleById(id: number): Promise<ArticleProps> {
  const articles = await getAllArticles();
  const article = articles.find((article) => {return article.id === id});
  if (!article)
    return {
      title: "页面不存在",
      date: "现在",
      author: "l1ne@r_5xian39",
      content: "# 你知道吗，你在访问一个不存在的页面",
      filename: "404",
      id: 404,
      description: "Article Not Found",
    };
  return article;
}
