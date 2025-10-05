import fs from "fs";
import { articleApiPath } from "@/lib/helpers";

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { metadata } from "./layout";
import {
  TypographyH1,
  TypographyP,
} from "@/components/ui/typography";
import matter from "gray-matter";
import RecentNews from "@/components/recent-news";
import PageHeader from "@/components/page-header";
import { DataProps } from "../models/props";
import PageContainer from "@/components/page-container";

const Home = () => {
  const recentNews =
    fs.readdirSync(articleApiPath)[fs.readdirSync(articleApiPath).length - 1];
  const source = fs.readFileSync(`src/content/${recentNews}`);
  const { data } = matter(source);
  return (
    <>
      <PageContainer>
        <PageHeader>
          <TypographyH1>{metadata.title?.toString()}</TypographyH1>
          <TypographyP>{metadata.description}</TypographyP>
        </PageHeader>
        
        <RecentNews data={data as DataProps} amount={fs.readdirSync(articleApiPath).length - 1} />
        <div className="grid auto-cols-auto md:grid-cols-2 gap-4">
          
        </div>
      </PageContainer>
    </>
  );
};

export default Home;
