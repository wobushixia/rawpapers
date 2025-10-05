import { metadata } from "@/app/layout";

const Footer = () => {
  return (
    <footer className="p-4">
      <div>
        <span className="leading-none font-medium">{metadata.title?.toString()} |</span>{" "}
        <span className="text-muted-foreground">{metadata.description}</span>
      </div>
    </footer>
  );
};

export default Footer;
