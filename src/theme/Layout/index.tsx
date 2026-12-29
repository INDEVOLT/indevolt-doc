import React, { useEffect, type ReactNode } from "react";
import { useLocation } from "@docusaurus/router";
import Layout from "@theme-original/Layout";
import type LayoutType from "@theme/Layout";
import type { WrapperProps } from "@docusaurus/types";
import BrowserRedirect from "@site/src/components/BrowserRedirect";

type Props = WrapperProps<typeof LayoutType>;

export default function LayoutWrapper(props: Props): ReactNode {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!pathname.replace(/\/$/, "").endsWith("/docs/hardware/quick-start")) {
      return;
    }

    const headings = Array.from(
      document.querySelectorAll<HTMLElement>("main h2[id^='quick-start-']"),
    ).reverse();
    let frame = 0;

    function updateSection() {
      frame = 0;
      const navbarBottom = document.querySelector(".navbar")?.getBoundingClientRect().bottom ?? 0;
      const readingLine = Math.max(navbarBottom + 24, window.innerHeight * 0.25);
      const current = headings.find((heading) => heading.getBoundingClientRect().top <= readingLine);
      if (current) {
        document.body.dataset.quickStartSection = current.id;
      } else {
        delete document.body.dataset.quickStartSection;
      }
    }

    function scheduleUpdate() {
      if (!frame) {
        frame = window.requestAnimationFrame(updateSection);
      }
    }

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    document.addEventListener("load", scheduleUpdate, true);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      document.removeEventListener("load", scheduleUpdate, true);
      delete document.body.dataset.quickStartSection;
    };
  }, [pathname, hash]);

  return (
    <>
      <BrowserRedirect />
      <Layout {...props} />
    </>
  );
}
