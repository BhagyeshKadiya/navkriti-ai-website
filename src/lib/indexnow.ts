import { businessConfig } from "@/lib/business-config";

export const INDEXNOW_DEFAULT_KEY = "7c9e4b2a1f8d3e60a5b2c9d4e8f1a3b7";
export const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";

export function getIndexNowKey(): string {
  return process.env.INDEXNOW_KEY?.trim() || INDEXNOW_DEFAULT_KEY;
}

export function filterIndexNowUrls(urls: string[]): string[] {
  const productionOrigin = new URL(businessConfig.siteUrl).origin;
  const seen = new Set<string>();
  const valid: string[] = [];

  for (const raw of urls) {
    try {
      const parsed = new URL(raw, productionOrigin);
      if (parsed.origin !== productionOrigin) {
        continue;
      }
      if (
        parsed.pathname.startsWith("/admin") ||
        parsed.pathname.startsWith("/api") ||
        parsed.pathname.startsWith("/_next")
      ) {
        continue;
      }
      const clean = `${parsed.origin}${parsed.pathname}`;
      if (!seen.has(clean)) {
        seen.add(clean);
        valid.push(clean);
      }
    } catch {
      continue;
    }
    if (valid.length >= 10000) {
      break;
    }
  }

  return valid;
}

export interface IndexNowSubmissionResult {
  submitted: boolean;
  statusCode: number;
  urlCount: number;
  message: string;
}

export async function submitIndexNowUrls(options: {
  urls: string[];
  key?: string;
  fetchFn?: typeof fetch;
}): Promise<IndexNowSubmissionResult> {
  const key = options.key?.trim() || getIndexNowKey();
  const productionHost = new URL(businessConfig.siteUrl).host;
  const keyLocation = `${businessConfig.siteUrl}/${key}.txt`;
  const urlList = filterIndexNowUrls(options.urls);

  if (urlList.length === 0) {
    return {
      submitted: false,
      statusCode: 0,
      urlCount: 0,
      message: "No eligible public canonical URLs to submit to IndexNow.",
    };
  }

  const doFetch = options.fetchFn ?? fetch;
  const response = await doFetch(INDEXNOW_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json; charset=utf-8",
    },
    body: JSON.stringify({
      host: productionHost,
      key,
      keyLocation,
      urlList,
    }),
  });

  if (response.status === 200 || response.status === 202) {
    return {
      submitted: true,
      statusCode: response.status,
      urlCount: urlList.length,
      message: `IndexNow accepted ${urlList.length} URL(s) (HTTP ${response.status}).`,
    };
  }

  return {
    submitted: false,
    statusCode: response.status,
    urlCount: urlList.length,
    message: `IndexNow returned HTTP ${response.status}.`,
  };
}
