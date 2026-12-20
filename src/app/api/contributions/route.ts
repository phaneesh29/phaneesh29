import { NextResponse } from "next/server";

export const revalidate = 3600;

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export async function GET() {
  try {
    const res = await fetch(
      "https://github-contributions-api.jogruber.de/v4/phaneesh29?y=last",
      {
        headers: { "User-Agent": "phaneesh29-portfolio" },
        next: { revalidate: 3600 },
      }
    );

    if (!res.ok) {
      return NextResponse.json({ ok: false, total: 0, contributions: [] }, { status: 502 });
    }

    const data = await res.json();
    const contributions: ContributionDay[] = Array.isArray(data?.contributions)
      ? data.contributions
      : [];
    const total =
      typeof data?.total?.lastYear === "number"
        ? data.total.lastYear
        : contributions.reduce((sum, d) => sum + (d.count || 0), 0);

    return NextResponse.json({
      ok: true,
      total,
      contributions,
    });
  } catch {
    return NextResponse.json({ ok: false, total: 0, contributions: [] }, { status: 502 });
  }
}
