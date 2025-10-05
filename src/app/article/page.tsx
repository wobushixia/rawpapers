import PageContainer from "@/components/page-container";
import PageHeader from "@/components/page-header";
import { metadata } from "../layout";
import { TypographyH1, TypographyP } from "@/components/ui/typography";
import { getAllArticles } from "@/lib/helpers";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import NewsCard from "@/components/news-card";

const Home = async () => {
  const articles = await getAllArticles();
  const articlesAmount = articles.length;
  return (
    <PageContainer>
      <PageHeader>
        <TypographyH1>文章</TypographyH1>
        <TypographyP>
          关于 {String(metadata.title)} 的新闻、资源和更新
        </TypographyP>
      </PageHeader>
      <div className="grid auto-cols-auto md:grid-cols-2 gap-4">
        {articles.map((item, index) => {
          return (
            <NewsCard article={item} key={index}></NewsCard>
          );
        })}
      </div>
    </PageContainer>
  );
};

export default Home;
