import { sheets, type sheets_v4 } from "@googleapis/sheets";
import { GoogleAuth, JWT } from "google-auth-library";
import type { CommerceEnquiryRecord } from "@/lib/db/commerce-enquiries";

export const DEFAULT_COMMERCE_SPREADSHEET_ID =
  "1AHtjCuLX619ibff09QiIfyBsJceJth5SOJzM46M_TkE";
export const DEFAULT_COMMERCE_SHEET_NAME = "Sheet1";

export const COMMERCE_SHEET_HEADERS = [
  "Submission ID",
  "Date & Time",
  "Brand Name",
  "Contact Person",
  "Contact Number",
  "Email",
  "Website Link",
  "Approximate SKUs",
  "Investment Ready",
  "Consent",
  "Lead Priority",
  "Lead Status",
  "Follow-up Date",
  "Remarks",
] as const;

export interface GoogleSheetsConfig {
  syncEnabled: boolean;
  spreadsheetId: string;
  sheetName: string;
  serviceAccountEmail: string;
  privateKey: string;
}

export interface SheetsApiAdapter {
  getValues: (params: {
    spreadsheetId: string;
    range: string;
  }) => Promise<string[][]>;
  appendRow: (params: {
    spreadsheetId: string;
    range: string;
    values: (string | number)[][];
  }) => Promise<void>;
}

export interface SyncToSheetResult {
  status: "synced" | "already_synced" | "disabled" | "not_configured";
  submissionId: string;
}

const SHEETS_TIMEOUT_MS = 10_000;
const DANGEROUS_FORMULA_PREFIX = /^[=+\-@\t\r]/;

export function normalizeServiceAccountPrivateKey(raw?: string): string {
  let value = (raw ?? "").trim();
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    value = value.slice(1, -1).trim();
  }
  return value.replace(/\\r\\n/g, "\n").replace(/\r\n/g, "\n").replace(/\\n/g, "\n").trim();
}

export function isValidPrivateKeyPem(key: string): boolean {
  const trimmed = key.trim();
  return (
    (trimmed.includes("-----BEGIN PRIVATE KEY-----") &&
      trimmed.includes("-----END PRIVATE KEY-----")) ||
    (trimmed.includes("-----BEGIN RSA PRIVATE KEY-----") &&
      trimmed.includes("-----END RSA PRIVATE KEY-----"))
  );
}

export function getGoogleSheetsConfig(): GoogleSheetsConfig {
  const rawPrivateKey = process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY ?? "";
  return {
    syncEnabled:
      process.env.GOOGLE_SHEETS_SYNC_ENABLED?.trim().toLowerCase() === "true",
    spreadsheetId:
      process.env.GOOGLE_SHEETS_SPREADSHEET_ID?.trim() ||
      DEFAULT_COMMERCE_SPREADSHEET_ID,
    sheetName:
      process.env.GOOGLE_SHEETS_SHEET_NAME?.trim() ||
      DEFAULT_COMMERCE_SHEET_NAME,
    serviceAccountEmail:
      process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim() || "",
    privateKey: normalizeServiceAccountPrivateKey(rawPrivateKey),
  };
}

export function isGoogleSheetsConfigured(
  config = getGoogleSheetsConfig()
): boolean {
  if (!config.spreadsheetId || !config.sheetName) {
    return false;
  }
  return Boolean(config.serviceAccountEmail && config.privateKey);
}

/**
 * Neutralize spreadsheet formula triggers on free-text cells while keeping
 * RAW Sheets API input mode as primary protection.
 */
export function sanitizeSheetTextCell(value: string): string {
  const cleaned = value.replace(/[\r\n]+/g, " ").trim();
  if (!cleaned) return "";
  if (DANGEROUS_FORMULA_PREFIX.test(cleaned)) {
    return `'${cleaned}`;
  }
  return cleaned;
}

export function formatKolkataDateTime(input: Date | string): string {
  const date = typeof input === "string" ? new Date(input) : input;
  const safeDate = Number.isNaN(date.getTime()) ? new Date() : date;

  const formatted = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(safeDate);

  return `${formatted} IST`;
}

export function buildCommerceSheetRow(
  record: Pick<
    CommerceEnquiryRecord,
    | "submission_id"
    | "created_at"
    | "brand_name"
    | "contact_person"
    | "contact_number"
    | "email"
    | "website_link"
    | "approx_skus"
    | "budget_150000"
    | "contact_consent"
    | "lead_priority"
  >
): (string | number)[] {
  // Always keep contact_number as a literal string (+91 prefix intact under RAW mode)
  const contactNumberString = String(record.contact_number).trim();

  return [
    record.submission_id,
    formatKolkataDateTime(record.created_at),
    sanitizeSheetTextCell(record.brand_name),
    sanitizeSheetTextCell(record.contact_person),
    contactNumberString,
    sanitizeSheetTextCell(record.email),
    sanitizeSheetTextCell(record.website_link ?? ""),
    Number(record.approx_skus),
    record.budget_150000,
    record.contact_consent ? "Yes" : "No",
    record.lead_priority,
    "New",
    "",
    "",
  ];
}

function createGoogleSheetsClient(
  config: GoogleSheetsConfig
): sheets_v4.Sheets {
  const scopes = ["https://www.googleapis.com/auth/spreadsheets"];
  const auth =
    config.serviceAccountEmail && config.privateKey
      ? new JWT({
          email: config.serviceAccountEmail,
          key: config.privateKey,
          scopes,
        })
      : new GoogleAuth({ scopes });

  return sheets({
    version: "v4",
    auth,
  });
}

export function createDefaultSheetsAdapter(
  config = getGoogleSheetsConfig()
): SheetsApiAdapter {
  const client = createGoogleSheetsClient(config);

  return {
    async getValues({ spreadsheetId, range }) {
      const response = await client.spreadsheets.values.get(
        {
          spreadsheetId,
          range,
          valueRenderOption: "UNFORMATTED_VALUE",
        },
        { timeout: SHEETS_TIMEOUT_MS }
      );
      return (response.data.values ?? []).map((row) =>
        row.map((cell) => String(cell ?? ""))
      );
    },

    async appendRow({ spreadsheetId, range, values }) {
      await client.spreadsheets.values.append(
        {
          spreadsheetId,
          range,
          valueInputOption: "RAW",
          insertDataOption: "INSERT_ROWS",
          includeValuesInResponse: false,
          requestBody: {
            values,
          },
        },
        { timeout: SHEETS_TIMEOUT_MS }
      );
    },
  };
}

export class SheetHeaderMismatchError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "SheetHeaderMismatchError";
  }
}

export async function verifyCommerceSheetHeaders(
  adapter: SheetsApiAdapter,
  config: Pick<GoogleSheetsConfig, "spreadsheetId" | "sheetName">
): Promise<void> {
  const rows = await adapter.getValues({
    spreadsheetId: config.spreadsheetId,
    range: `${config.sheetName}!A1:N1`,
  });
  const headerRow = rows[0] ?? [];

  for (let i = 0; i < COMMERCE_SHEET_HEADERS.length; i += 1) {
    const expected = COMMERCE_SHEET_HEADERS[i];
    const actual = (headerRow[i] ?? "").trim();
    if (actual !== expected) {
      throw new SheetHeaderMismatchError(
        `Unexpected header at column ${i + 1}: expected "${expected}", found "${actual || "(empty)"}".`
      );
    }
  }
}

export async function submissionExistsInSheet(
  adapter: SheetsApiAdapter,
  config: Pick<GoogleSheetsConfig, "spreadsheetId" | "sheetName">,
  submissionId: string
): Promise<boolean> {
  const idColumnRows = await adapter.getValues({
    spreadsheetId: config.spreadsheetId,
    range: `${config.sheetName}!A:A`,
  });
  return idColumnRows.some((row) => (row[0] ?? "").trim() === submissionId);
}

export async function syncCommerceEnquiryToSheet(
  record: CommerceEnquiryRecord,
  options: {
    adapter?: SheetsApiAdapter;
    config?: GoogleSheetsConfig;
  } = {}
): Promise<SyncToSheetResult> {
  const config = options.config ?? getGoogleSheetsConfig();
  if (!config.syncEnabled) {
    return { status: "disabled", submissionId: record.submission_id };
  }

  if (!options.adapter && !isGoogleSheetsConfigured(config)) {
    return { status: "not_configured", submissionId: record.submission_id };
  }

  const adapter = options.adapter ?? createDefaultSheetsAdapter(config);

  // 1. Validate sheet schema before touching rows
  await verifyCommerceSheetHeaders(adapter, config);

  // 2. Check existing Submission ID first (never duplicate or overwrite existing rows)
  const existsBeforeAppend = await submissionExistsInSheet(
    adapter,
    config,
    record.submission_id
  );
  if (existsBeforeAppend) {
    return { status: "already_synced", submissionId: record.submission_id };
  }

  // 3. Append single new row using RAW input mode + INSERT_ROWS
  const rowValues = buildCommerceSheetRow(record);
  try {
    await adapter.appendRow({
      spreadsheetId: config.spreadsheetId,
      range: `${config.sheetName}!A:N`,
      values: [rowValues],
    });
    return { status: "synced", submissionId: record.submission_id };
  } catch (appendError) {
    // Ambiguous timeout / network failure reconciliation: check whether Google Sheets persisted it
    try {
      const existsAfterFailure = await submissionExistsInSheet(
        adapter,
        config,
        record.submission_id
      );
      if (existsAfterFailure) {
        return {
          status: "already_synced",
          submissionId: record.submission_id,
        };
      }
    } catch {
      // Preserve original append failure if reconciliation lookup also fails
    }

    throw appendError;
  }
}
