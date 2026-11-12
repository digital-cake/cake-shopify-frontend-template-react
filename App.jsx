import { BrowserRouter, Link } from "react-router-dom";

import { NavMenu } from "@shopify/app-bridge-react";
import Routes from "./Routes";

import { QueryProvider } from "./components";

export default function App() {
  // Any .tsx or .jsx files in /pages will become a route
  // See documentationzfor <Routes /> for more info
  const pages = import.meta.glob("./pages/**/!(*.test.[jt]sx)*.([jt]sx)", {
    eager: true,
  });

  return (
    <BrowserRouter>
      <QueryProvider>
        <NavMenu>
          <Link to="/" rel="home">
            Home
          </Link>
        </NavMenu>
        <Routes pages={pages} />
      </QueryProvider>
    </BrowserRouter>
  );
}
