import { Presentation } from "./presentation/presentation";
import { slideContent } from "./presentation/slides";
import "./presentation/presentation.css";

export default function Home() {
  return <Presentation content={slideContent} />;
}
