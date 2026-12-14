import fs from "node:fs";
import path from "node:path";
import { sheets } from "@googleapis/sheets";
import { JWT } from "google-auth-library";

const EXPECTED_HEADERS = [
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
];

function stripMatchingQuotes(value) {
  const trimmed = value.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
}

function normalizePrivateKey(raw) {
  return stripMatchingQuotes(raw ?? "")
    .replace(/\\r\\n/g, "\n")
    .replace(/\r\n/g, "\n")
    .replace(/\\n/g, "\n")
    .trim();
}

function isValidPrivateKeyPem(key) {
  return (
    (key.includes("-----BEGIN PRIVATE KEY-----") &&
      key.includes("-----END PRIVATE KEY-----")) ||
    (key.includes("-----BEGIN RSA PRIVATE KEY-----") &&
      key.includes("-----END RSA PRIVATE KEY-----"))
  );
}

function loadEnvLocal() {
  const envPath = path.resolve(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) {
    return { exists: false, map: {} };
  }

  const map = {};
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIdx = trimmed.indexOf("=");
    if (eqIdx <= 0) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    const val = trimmed.slice(eqIdx + 1).trim();
    map[key] = val;
    if (!(key in process.env) || !process.env[key]) {
      process.env[key] = stripMatchingQuotes(val);
    }
  }
  return { exists: true, map };
}

function statusOf(val) {
  return val && stripMatchingQuotes(val).length > 0 ? "configured" : "missing";
}

async function main() {
  const requireLive = process.argv.includes("--require-live");
  const envLocal = loadEnvLocal();

  const spreadsheetId = stripMatchingQuotes(
    process.env.GOOGLE_SHEETS_SPREADSHEET_ID ?? "",
  );
  const sheetName = stripMatchingQuotes(
    process.env.GOOGLE_SHEETS_SHEET_NAME ?? "",
  );
  const serviceAccountEmail = stripMatchingQuotes(
    process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL ?? "",
  );
  const privateKey = normalizePrivateKey(
    process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY ?? "",
  );

  const emailStatus = !serviceAccountEmail
    ? "missing"
    : serviceAccountEmail.includes("@") &&
        serviceAccountEmail.includes(".iam.gserviceaccount.com")
      ? "configured"
      : "invalid";

  const privateKeyStatus = !privateKey
    ? "missing"
    : isValidPrivateKeyPem(privateKey)
      ? "configured"
      : "invalid";

  console.log("=== Navkriti AI Commerce 360 — Google Sheets Verification (Read-Only) ===");
  console.log(`.env.local file: ${envLocal.exists ? "configured" : "missing"}`);
  console.log(`DATABASE_URL: ${statusOf(process.env.DATABASE_URL)}`);
  console.log(`COMMERCE_ENQUIRY_ENABLED: ${statusOf(process.env.COMMERCE_ENQUIRY_ENABLED)}`);
  console.log(`GOOGLE_SHEETS_SYNC_ENABLED: ${statusOf(process.env.GOOGLE_SHEETS_SYNC_ENABLED)}`);
  console.log(`GOOGLE_SHEETS_SPREADSHEET_ID: ${statusOf(spreadsheetId)}`);
  console.log(`GOOGLE_SHEETS_SHEET_NAME: ${statusOf(sheetName)}`);
  console.log(`GOOGLE_SERVICE_ACCOUNT_EMAIL: ${emailStatus}`);
  console.log(`GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY: ${privateKeyStatus}`);

  if (privateKeyStatus === "invalid" || emailStatus === "invalid") {
    console.error(
      "\nConfiguration status: INVALID — check email domain or PEM boundaries in .env.local without pasting raw secrets into chat.",
    );
    process.exit(2);
  }

  if (
    privateKeyStatus === "missing" ||
    emailStatus === "missing" ||
    !spreadsheetId ||
    !sheetName
  ) {
    console.log(
      "\nRead-only Sheets API check skipped: GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY is missing in .env.local.",
    );
    console.log(
      "Next step for owner: paste the generated JSON private_key value into GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY in .env.local and run `pnpm.cmd run sheets:verify`.",
    );
    process.exit(requireLive ? 1 : 0);
  }

  try {
    const auth = new JWT({
      email: serviceAccountEmail,
      key: privateKey,
      scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"],
    });

    await auth.authorize();
    console.log("Service Account JWT auth: PASS");

    const client = sheets({ version: "v4", auth });
    const meta = await client.spreadsheets.get({
      spreadsheetId,
      fields: "properties.title,sheets.properties.title",
    });

    const title = meta.data.properties?.title ?? "(untitled)";
    const sheetTitles = (meta.data.sheets ?? []).map(
      (s) => s.properties?.title ?? "",
    );
    console.log(`Spreadsheet access (read-only): PASS (Title: ${title})`);

    if (!sheetTitles.includes(sheetName)) {
      console.error(
        `Sheet tab verification: FAIL — tab "${sheetName}" not found.`,
      );
      process.exit(2);
    }
    console.log(`Sheet tab "${sheetName}": PASS`);

    const headerRes = await client.spreadsheets.values.get({
      spreadsheetId,
      range: `${sheetName}!A1:N1`,
    });

    const actualHeaders = (headerRes.data.values?.[0] ?? []).map((h) =>
      String(h ?? "").trim(),
    );

    const mismatches = EXPECTED_HEADERS.map((expected, idx) => ({
      column: String.fromCharCode(65 + idx),
      expected,
      actual: actualHeaders[idx] ?? "(missing)",
    })).filter((entry) => entry.expected !== entry.actual);

    if (mismatches.length > 0) {
      console.error("14-column header verification: FAIL");
      for (const m of mismatches) {
        console.error(
          `  Column ${m.column}: expected "${m.expected}", got "${m.actual}"`,
        );
      }
      process.exit(2);
    }

    console.log("14-column header verification (A1:N1): PASS (14/14 exact match)");
    console.log("Write operations performed: 0 (strictly read-only)");
  } catch (err) {
    const safeMsg =
      err instanceof Error
        ? err.message
            .replace(/-----BEGIN[\s\S]*?END[\s\S]*?-----/g, "[REDACTED_KEY]")
            .replace(/Bearer\s+[A-Za-z0-9._-]+/gi, "Bearer [REDACTED]")
        : "Unknown error";
    console.error(`\nGoogle Sheets read-only verification FAILED: ${safeMsg}`);
    process.exit(2);
  }
}

main();
