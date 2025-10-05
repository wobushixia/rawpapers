import PageContainer from "@/components/page-container";
import PageHeader from "@/components/page-header";
import { TypographyH1, TypographyP } from "@/components/ui/typography";
import { metadata } from "../layout";
import { WriterProps } from "@/models/props";
import WriterCard from "@/components/writer-card";

const writers: WriterProps[] = [
  {
    name: "l1ne@r_5xian39",
    description:
      "行万里路，栽千次坑。前端忠实粉！这个网站的制作者，社长是我秘书。",
    badges: ["人报技术宅"],
  },
];

const Home = () => {
  return (
    <PageContainer>
      <PageHeader>
        <TypographyH1>关于</TypographyH1>
        <TypographyP>
          关于 {String(metadata.title)} 的逻辑架构及组成
        </TypographyP>
      </PageHeader>
      这些人在人报有着卓越的贡献，列出来以供记录及留念。
      <div className="grid auto-cols-auto md:grid-cols-2 gap-4">
        {writers.map((writer) => {
          return <WriterCard key={writer.name} writer={writer} />;
        })}
      </div>
    </PageContainer>
  );
};

export default Home;
