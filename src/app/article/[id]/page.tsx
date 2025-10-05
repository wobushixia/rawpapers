import matter from "gray-matter";
import { MDXRemote } from "next-mdx-remote-client/rsc";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import {
  TypographyBlockquote,
  TypographyH1,
  TypographyH2,
  TypographyH3,
  TypographyH4,
  TypographyInlineCode,
  TypographyLarge,
  TypographyList,
  TypographyMuted,
  TypographyP,
} from "@/components/ui/typography";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Share } from "lucide-react";
import { getArticleById } from "@/lib/helpers";

const mdxOptions = {
  mdxOptions: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
  },
};

const components = {
  h1: TypographyH1,
  h2: TypographyH2,
  h3: TypographyH3,
  h4: TypographyH4,
  p: TypographyP,
  blockquote: TypographyBlockquote,
  ul: TypographyList,
  strong: TypographyLarge,
  b: TypographyLarge,
  code: TypographyInlineCode,
};

export default async function Page({
  params,
}: {
  params: Promise<{ id: number }>;
}) {
  const { id } = await params;
  const article = await getArticleById(Number(id));

  return (
    <article className="flex flex-col gap-4">
      <TypographyH1>{article.title}</TypographyH1>
      <span className="scroll-m-20 text-muted-foreground text-3xl font-semibold tracking-tight first:mt-0">
        {article.author}
      </span>
      <Card>
        <CardHeader>
          <CardDescription>前言：{article.description}</CardDescription>
          <CardAction>
            <Button variant="secondary" size="icon">
              <Share />
            </Button>
          </CardAction>
        </CardHeader>

        <CardContent>
          <MDXRemote
            source={article.content}
            options={mdxOptions}
            components={components}
          ></MDXRemote>
        </CardContent>
        <CardFooter>
          <div className="flex flex-col gap-2">
            <TypographyMuted>日期：{article.date}</TypographyMuted>
          </div>
        </CardFooter>
      </Card>
    </article>
  );
}
