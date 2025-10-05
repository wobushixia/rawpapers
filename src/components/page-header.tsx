const PageHeader = ({ children }: { children?: React.ReactNode }) => {
  return <div className="m-auto flex flex-col text-center">{children}</div>;
};

export default PageHeader;
