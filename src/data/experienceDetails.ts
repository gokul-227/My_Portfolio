/** Derived, presentation-only helpers for the Experience page. No new facts. */
const MONTHS: Record<string, number> = {
  JAN: 0, FEB: 1, MAR: 2, APR: 3, MAY: 4, JUN: 5,
  JUL: 6, AUG: 7, SEP: 8, OCT: 9, NOV: 10, DEC: 11,
};

/** Parse "APR 2025 – MAR 2026" / "13 MAR 2023 – 10 OCT 2024" / "JUL 2026 – PRESENT". */
export function parsePeriod(dates: string, now = new Date()) {
  const [startText, endText = ""] = dates.split(/\s[–-]\s/);
  const toDate = (text: string) => {
    const m = text.toUpperCase().match(/([A-Z]{3})\s+(\d{4})/);
    return m ? new Date(Number(m[2]), MONTHS[m[1]] ?? 0, 1) : undefined;
  };
  const start = toDate(startText);
  const current = /PRESENT/i.test(endText);
  const end = current ? now : toDate(endText);
  const months =
    start && end
      ? Math.max(
          1,
          (end.getFullYear() - start.getFullYear()) * 12 +
            end.getMonth() -
            start.getMonth() +
            (current ? 0 : 1),
        )
      : 0;
  return { start, end, current, months };
}

export function formatDuration(months: number) {
  const y = Math.floor(months / 12);
  const m = months % 12;
  const parts = [];
  if (y) parts.push(`${y} yr${y > 1 ? "s" : ""}`);
  if (m) parts.push(`${m} mo${m > 1 ? "s" : ""}`);
  return parts.join(" ") || "1 mo";
}

const GROUPS: { key: string; label: string; match: RegExp }[] = [
  { key: "cloud", label: "Cloud", match: /AWS|Glue|Athena|S3|Lambda|API Gateway|DynamoDB|EventBridge|Google Cloud|Cloud Run|Cloudflare|CloudFormation/i },
  { key: "data", label: "Data", match: /PySpark|Airflow|PostgreSQL|SQL|Oracle HCM|Taleo/i },
  { key: "languages", label: "Languages", match: /^(Python|TypeScript)$/i },
  { key: "devops", label: "DevOps & platform", match: /Terraform|Jenkins|CI\/CD|Platform Engineering/i },
  { key: "security", label: "Security & identity", match: /OAuth/i },
];

/** Group a role's technologies into labelled buckets, preserving order. */
export function groupTechnologies(technologies: string[]) {
  const out = GROUPS.map((g) => ({ ...g, items: [] as string[] }));
  const other = { key: "other", label: "Other", match: /./, items: [] as string[] };
  for (const t of technologies) {
    const group = out.find((g) => g.match.test(t)) ?? other;
    group.items.push(t);
  }
  return [...out, other].filter((g) => g.items.length);
}

/** Industry for each employer engagement, from the documented client context. */
export const industries: Record<string, string> = {
  neobim: "Engineering software",
  natwest: "Banking",
  eclerx: "Healthcare & customer data",
  "code-experts": "Engineering services",
  "aligned-automation": "Healthcare",
  infosys: "Retail",
  ibm: "Health insurance",
  iprimed: "Education",
};

export const tones = [
  "blue", "violet", "teal", "orange", "indigo", "pink", "cyan", "amber",
] as const;
