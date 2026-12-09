"use client";

import type { Data } from "@puckeditor/core";
import { RenderClient } from "@pantheon-systems/p1-next-sdk/render";
import type { PublishedPageLocalization } from "@pantheon-systems/p1-next-sdk";
import config from "../../puck.config";
import { LocaleSuggestion } from "../../components/locale-suggestion";

export function Client({
  data,
  pageMetadata,
  localization,
}: {
  data: Data;
  pageMetadata?: {
    route: string;
    documentName?: string;
    pageType?: "page" | "template" | "override";
  };
  localization?: PublishedPageLocalization;
}) {
  return (
    <>
      <RenderClient config={config} data={data} />
      {localization && <LocaleSuggestion />}
      {pageMetadata && (
        <footer className="mt-16 border-t border-gray-200 py-4 text-center text-sm text-gray-500">
          Rendered with{" "}
          <span className="font-medium">
            {pageMetadata.documentName || pageMetadata.route}
          </span>{" "}
          from{" "}
          <span className="font-medium">
            {pageMetadata.pageType === "page" && "page"}
            {pageMetadata.pageType === "template" && "page template"}
            {pageMetadata.pageType === "override" && "page template override"}
            {!pageMetadata.pageType && "page"}
          </span>{" "}
          at route{" "}
          <span className="font-mono text-xs">{pageMetadata.route}</span>
        </footer>
      )}
    </>
  );
}
