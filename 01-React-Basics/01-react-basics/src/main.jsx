import { createRoot } from "react-dom/client";
import { MainContent } from "./components/MainContent";

const root = createRoot(document.getElementById("root"));

root.render(
    <MainContent numProp={1} stringProp="stringProp" />
)