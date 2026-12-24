import { ReactNode } from "react";

interface IContainerProps {
  children: ReactNode;
}

const Container = ({ children }: IContainerProps) => {
  return <div className="px-4 md:px-10 lg:px-14">{children}</div>;
};

export default Container;
