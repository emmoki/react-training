import { ReactNode } from "react";

export interface ButtonProps {
  color: string;
  children: ReactNode;
  onClick: () => void;
}
