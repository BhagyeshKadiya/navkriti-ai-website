import { describe, expect, it, vi } from "vitest";
import {
  filterIndexNowUrls,
  INDEXNOW_DEFAULT_KEY,
  submitIndexNowUrls,
} from "@/lib/indexnow";

describe("IndexNow integration utility", () => {
  it("filters only canonical https://www.navkritiai.com URLs and rejects private/preview/duplicate paths", () => {
    const filtered = filterIndexNowUrls([
      "https://www.navkritiai.com/",
      "https://www.navkritiai.com/contact?utm=test",
      "https://www.navkritiai.com/contact",
      "https://www.navkritiai.com/admin/enquiries",
      "https://www.navkritiai.com/api/health",
      "https://navkritiai.com/services",
      "https://navkriti-ai-website.vercel.app/",
      "https://evil.example/phish",
    ]);

    expect(filtered).toEqual([
      "https://www.navkritiai.com/",
      "https://www.navkritiai.com/contact",
    ]);
  });

  it("submits valid IndexNow JSON payload and reports HTTP 200/202 cleanly", async () => {
    const fetchMock = vi.fn(
      async () => new Response(null, { status: 202 })
    );

    const res = await submitIndexNowUrls({
      urls: [
        "https://www.navkritiai.com/",
        "https://www.navkritiai.com/locations/silvassa",
      ],
      fetchFn: fetchMock as unknown as typeof fetch,
    });

    expect(res.submitted).toBe(true);
    expect(res.statusCode).toBe(202);
    expect(res.urlCount).toBe(2);
    expect(fetchMock).toHaveBeenCalledTimes(1);

    const [endpoint, init] = fetchMock.mock.calls[0] as unknown as [
      string,
      RequestInit,
    ];
    expect(endpoint).toBe("https://api.indexnow.org/indexnow");
    const body = JSON.parse(String(init.body));
    expect(body).toEqual({
      host: "www.navkritiai.com",
      key: INDEXNOW_DEFAULT_KEY,
      keyLocation: `https://www.navkritiai.com/${INDEXNOW_DEFAULT_KEY}.txt`,
      urlList: [
        "https://www.navkritiai.com/",
        "https://www.navkritiai.com/locations/silvassa",
      ],
    });
  });

  it("skips network call cleanly when zero eligible URLs remain", async () => {
    const fetchMock = vi.fn();
    const res = await submitIndexNowUrls({
      urls: ["https://www.navkritiai.com/admin/enquiries"],
      fetchFn: fetchMock as unknown as typeof fetch,
    });

    expect(res.submitted).toBe(false);
    expect(res.urlCount).toBe(0);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
