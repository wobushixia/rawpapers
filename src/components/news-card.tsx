"use client";

import { ArticleProps } from "@/models/props";
import { Button } from "./ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardAction,
  CardContent,
} from "./ui/card";
import { useRouter } from "next/navigation";
import { TypographyP } from "./ui/typography";

const NewsCard = ({ article }: { article: ArticleProps }) => {
  const router = useRouter();
  const handleClick = () => {
    router.push(`/article/${article.id}`);
  };

  return (
    <Card key={article.date}>
      <CardHeader>
        <CardTitle>{article.title}</CardTitle>
        <CardDescription>{article.author}</CardDescription>
        <CardAction>
          <Button onClick={handleClick}>浏览</Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <TypographyP><span className="text-muted-foreground">{article.description}</span></TypographyP>
      </CardContent>
    </Card>
  );
};

export default NewsCard;
