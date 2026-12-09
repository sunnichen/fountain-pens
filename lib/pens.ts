import type {
  RemoteDatasourceFetcher,
  RemoteDatasourceFetcherParams,
} from "@pantheon-systems/p1-next-sdk/server";
import pensData from "../data/pens.json";
import { getFirstValue, savedValue } from "./fetcher-helpers";

type Pen = (typeof pensData)[number];

const PENS: Pen[] = pensData;

/** Pen id from `?id=`, the editor's saved preview value, or the `:id` route param. */
function resolvePenId(params: RemoteDatasourceFetcherParams): string | undefined {
  const { searchParams, urlParams, savedPreviewParams } = params;
  return (
    getFirstValue(searchParams, "id") ??
    savedValue(savedPreviewParams, "id") ??
    urlParams.id ??
    undefined
  );
}

export const PENS_FETCHERS: RemoteDatasourceFetcher[] = [
  {
    id: "pens_list",
    fetch: async () => ({ items: PENS }),
  },
  {
    id: "pen",
    fetch: async (params) => {
      const id = resolvePenId(params);
      const pen = PENS.find((p) => p.id === id);
      return pen ? { ...pen } : {};
    },
  },
];
