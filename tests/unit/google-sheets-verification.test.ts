import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  COMMERCE_SHEET_HEADERS,
  getGoogleSheetsConfig,
  isValidPrivateKeyPem,
  normalizeServiceAccountPrivateKey,
} from "@/lib/server/google-sheets";

const SAMPLE_ESCAPED_PEM =
  "-----BEGIN PRIVATE KEY-----\\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQCtestline1\\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQCtestline2\\n-----END PRIVATE KEY-----\\n";

describe("Google Sheets private key normalization and verification helpers", () => {
  const prevEnv = { ...process.env };

  beforeEach(() => {
    process.env = { ...prevEnv };
  });

  afterEach(() => {
    process.env = { ...prevEnv };
  });

  it("normalizes escaped \\n and optional wrapping quotes in private keys", () => {
    const normalized = normalizeServiceAccountPrivateKey(
      `"${SAMPLE_ESCAPED_PEM}"`,
    );

    expect(normalized).toContain("-----BEGIN PRIVATE KEY-----\n");
    expect(normalized).toContain("\n-----END PRIVATE KEY-----");
    expect(normalized).not.toContain("\\n");
    expect(isValidPrivateKeyPem(normalized)).toBe(true);
  });

  it("normalizes CRLF and single-quoted keys cleanly", () => {
    const crlfKey =
      "'-----BEGIN RSA PRIVATE KEY-----\\r\\nABC123\\r\\n-----END RSA PRIVATE KEY-----'";
    const normalized = normalizeServiceAccountPrivateKey(crlfKey);

    expect(normalized).toBe(
      "-----BEGIN RSA PRIVATE KEY-----\nABC123\n-----END RSA PRIVATE KEY-----",
    );
    expect(isValidPrivateKeyPem(normalized)).toBe(true);
  });

  it("rejects empty or malformed private key strings safely", () => {
    expect(isValidPrivateKeyPem("")).toBe(false);
    expect(isValidPrivateKeyPem("not-a-valid-pem")).toBe(false);
    expect(
      isValidPrivateKeyPem("-----BEGIN PRIVATE KEY-----\nmissing-end"),
    ).toBe(false);
  });

  it("reads normalized private key and production sheet defaults from config", () => {
    process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL =
      "navkriti-leads@navkriti-ai-lead-automation.iam.gserviceaccount.com";
    process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY = SAMPLE_ESCAPED_PEM;
    process.env.GOOGLE_SHEETS_SPREADSHEET_ID =
      "1AHtjCuLX619ibff09QiIfyBsJceJth5SOJzM46M_TkE";
    process.env.GOOGLE_SHEETS_SHEET_NAME = "Sheet1";

    const config = getGoogleSheetsConfig();
    expect(config.serviceAccountEmail).toBe(
      "navkriti-leads@navkriti-ai-lead-automation.iam.gserviceaccount.com",
    );
    expect(config.spreadsheetId).toBe(
      "1AHtjCuLX619ibff09QiIfyBsJceJth5SOJzM46M_TkE",
    );
    expect(config.sheetName).toBe("Sheet1");
    expect(isValidPrivateKeyPem(config.privateKey)).toBe(true);
    expect(COMMERCE_SHEET_HEADERS).toHaveLength(14);
  });
});
