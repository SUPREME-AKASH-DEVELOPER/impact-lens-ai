import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import Index from "./pages/Index";

export const render = () =>
  renderToString(
    <StaticRouter location="/">
      <Index />
    </StaticRouter>,
  );
