import "../styles.css";
import "./pens.css";
import { HtmlShell } from "../../components/html-shell";

/** Root layout for the code-built pen detail pages at /pens/:id. */
export default function PensLayout({ children }: { children: React.ReactNode }) {
  return <HtmlShell lang="en">{children}</HtmlShell>;
}
