import rpIcon from "@/app/favicon.ico";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuLink,
} from "@/components/ui/navigation-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";
import { TypographyP } from "../ui/typography";

const Navbar = () => {
  return (
    <header className="sticky top-0 bg-background p-4">
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuLink asChild>
              <Avatar>
                <Link href="/">
                  <AvatarImage src={rpIcon.src} />
                  <AvatarFallback>rpIcon</AvatarFallback>
                </Link>
              </Avatar>
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink asChild>
              <Link href="/article">
                <TypographyP>文章</TypographyP>
              </Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink asChild>
              <Link href="/about">
                <TypographyP>关于</TypographyP>
              </Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </header>
  );
};

export default Navbar;
