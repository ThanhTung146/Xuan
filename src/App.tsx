/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from "react";
import Header from "./components/Header";
import Page1 from "./components/Page1";
import Page2 from "./components/Page2";
import Page3 from "./components/Page3";

export default function App() {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    return () => {
      document.documentElement.style.scrollBehavior = "auto";
    };
  }, []);

  return (
    <div className="bg-[#0C0A09] min-h-screen text-[#F5F5F4] overflow-x-hidden font-sans">
      <Header />
      <main className="flex flex-col relative w-full">
        <Page1 />
        <Page2 />
        <Page3 />
      </main>
    </div>
  );
}
