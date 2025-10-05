import { WriterProps } from "@/models/props";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { TypographyP } from "./ui/typography";
import { Badge } from "./ui/badge";

const WriterCard = ({ writer }: { writer: WriterProps }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{writer.name}</CardTitle>
        <CardDescription>
          {writer.badges.map((badge, index) => (
            <Badge key={index}>{badge}</Badge>
          ))}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <TypographyP>{writer.description}</TypographyP>
      </CardContent>
    </Card>
  );
};

export default WriterCard;
