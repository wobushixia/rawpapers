"use client";

import { DataProps } from "@/models/props";
import { Button } from "./ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardAction,
  CardContent,
  CardFooter,
} from "./ui/card";
import { TypographySmall } from "./ui/typography";
import { useRouter } from "next/navigation";

const RecentNews = ({ data, amount }: { data: DataProps; amount: number }) => {
  const router = useRouter();
  const handleClick = () => {
    router.push(`/article/${amount}`);
  };
  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>最近新闻</CardTitle>
          <CardDescription>唤醒当下记忆，抓住时代潮流。</CardDescription>
          <CardAction>
            <Button onClick={handleClick}>浏览</Button>
          </CardAction>
        </CardHeader>
        <CardContent className="text-center">
          <span className="scroll-m-20 text-3xl font-extrabold tracking-tight text-balance">
            {data.title}
          </span>
        </CardContent>
        <CardFooter>
          <div className="flex flex-col gap-2">
            <TypographySmall>作者：{data.author}</TypographySmall>
            <TypographySmall>日期：{data.date}</TypographySmall>
          </div>
        </CardFooter>
      </Card>
    </>
  );
};

export default RecentNews;
