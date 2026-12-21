import assert from "node:assert/strict";
import { describe, it } from "node:test";

const load = (rel: string) => import(new URL(`../../${rel}`, import.meta.url).href);
const r = await load("src/lib/tools-logic/retention.ts");

const d = (s: string) => r.parseISODate(s);
const iso = (x: Date) => r.toISODate(x);

describe("DUA : dates et fins de mois", () => {
  it("rejette les dates invalides", () => {
    assert.equal(d("2025-02-30"), null);
    assert.equal(d("abc"), null);
    assert.equal(d(""), null);
    assert.ok(d("2024-02-29"));
  });

  it("31 janvier + 1 mois = fin février (non bissextile / bissextile)", () => {
    assert.equal(iso(r.addMonthsClamped(d("2025-01-31"), 1)), "2025-02-28");
    assert.equal(iso(r.addMonthsClamped(d("2024-01-31"), 1)), "2024-02-29");
  });

  it("29 février + 12 mois ramène au 28 février", () => {
    assert.equal(iso(r.addMonthsClamped(d("2024-02-29"), 12)), "2025-02-28");
    assert.equal(iso(r.addMonthsClamped(d("2024-02-29"), 48)), "2028-02-29");
  });

  it("gère le passage d'année et les mois négatifs", () => {
    assert.equal(iso(r.addMonthsClamped(d("2025-11-15"), 3)), "2026-02-15");
    assert.equal(iso(r.addMonthsClamped(d("2025-03-31"), -1)), "2025-02-28");
    assert.equal(iso(r.addMonthsClamped(d("2025-01-10"), -2)), "2024-11-10");
  });

  it("addDuration combine années et mois", () => {
    assert.equal(iso(r.addDuration(d("2020-05-10"), 2, 3)), "2022-08-10");
    assert.equal(iso(r.addDuration(d("2020-05-10"), 0, 0)), "2020-05-10");
  });

  it("diffInDays et diffYMD", () => {
    assert.equal(r.diffInDays(d("2025-01-01"), d("2025-01-31")), 30);
    assert.equal(r.diffInDays(d("2025-01-31"), d("2025-01-01")), -30);
    assert.equal(r.diffInDays(d("2024-02-28"), d("2024-03-01")), 2);
    assert.deepEqual(r.diffYMD(d("2020-01-15"), d("2022-03-20")), { years: 2, months: 2, days: 5, negative: false });
    assert.deepEqual(r.diffYMD(d("2022-03-20"), d("2020-01-15")), { years: 2, months: 2, days: 5, negative: true });
    assert.deepEqual(r.diffYMD(d("2025-01-31"), d("2025-02-28")), { years: 0, months: 1, days: 0, negative: false });
  });
});

describe("DUA : statut avec « aujourd'hui » injecté", () => {
  const input = { start: "2020-01-31", years: 5, months: 1, alertMonths: 6 };
  // échéance : 2020-01-31 + 61 mois = 2025-02-28 ; alerte : 2024-08-28

  it("calcule échéance et date d'alerte", () => {
    const res = r.computeRetention(input, d("2024-01-01"));
    assert.equal(iso(res.echeance), "2025-02-28");
    assert.equal(iso(res.alertDate), "2024-08-28");
    assert.equal(res.totalMonths, 61);
  });

  it("en cours, alerte, échue", () => {
    assert.equal(r.computeRetention(input, d("2024-08-27")).status, "ongoing");
    assert.equal(r.computeRetention(input, d("2024-08-28")).status, "alert");
    assert.equal(r.computeRetention(input, d("2025-02-27")).status, "alert");
    assert.equal(r.computeRetention(input, d("2025-02-28")).status, "expired");
    assert.equal(r.computeRetention(input, d("2030-01-01")).status, "expired");
  });

  it("jours restants positifs puis dépassés", () => {
    assert.equal(r.computeRetention(input, d("2025-02-18")).daysRemaining, 10);
    const late = r.computeRetention(input, d("2025-03-10"));
    assert.equal(late.daysRemaining, -10);
    assert.equal(late.ymd.negative, true);
  });

  it("délai d'alerte nul : pas d'état alerte", () => {
    const res = r.computeRetention({ ...input, alertMonths: 0 }, d("2025-02-27"));
    assert.equal(res.status, "ongoing");
  });

  it("date invalide : null", () => {
    assert.equal(r.computeRetention({ ...input, start: "" }, d("2024-01-01")), null);
  });
});

describe("DUA : lot, tri et CSV", () => {
  const today = d("2024-01-01");
  const rows = [
    { id: 1, label: "B", start: "2020-01-01", years: 10, months: 0, fate: "destroy" },
    { id: 2, label: "A", start: "2015-01-01", years: 5, months: 0, fate: "permanent" },
    { id: 3, label: "sans date", start: "", years: 1, months: 0, fate: "tbd" },
    { id: 4, label: 'C "x"; y', start: "2021-06-30", years: 1, months: 0, fate: "sample" },
  ];

  it("trie par échéance, lignes incomplètes en dernier", () => {
    const sorted = r.sortByDeadline(r.computeBatch(rows, 0, today));
    assert.deepEqual(sorted.map((x: { id: number }) => x.id), [2, 4, 1, 3]);
  });

  it("exporte un CSV échappé", () => {
    const sorted = r.sortByDeadline(r.computeBatch(rows, 0, today));
    const csv = r.batchToCsv(sorted, {
      headers: ["Libellé", "Départ", "Durée", "Sort", "Échéance", "État"],
      fate: { permanent: "P", destroy: "E", sample: "T", tbd: "?" },
      status: { ongoing: "en cours", alert: "alerte", expired: "échue" },
      units: { years: "a", months: "m" },
    });
    const lines = csv.split("\r\n");
    assert.equal(lines[0], "Libellé;Départ;Durée;Sort;Échéance;État");
    assert.equal(lines[1], "A;2015-01-01;5a 0m;P;2020-01-01;échue");
    assert.equal(lines[2], '"C ""x""; y";2021-06-30;1a 0m;T;2022-06-30;échue');
    assert.equal(lines[4], "sans date;;1a 0m;?;;");
  });

  it("neutralise les débuts de formule", () => {
    assert.equal(r.csvCell("=1+1"), "'=1+1");
  });
});

describe("DUA : bornes, durée nulle, lignes vides, CSV EN", () => {
  const today = d("2024-01-01");
  const base = { start: "2020-01-01", years: 1, months: 0, alertMonths: 0 };

  it("plafonne la durée à 999 ans au total et le signale", () => {
    const res = r.computeRetention({ ...base, years: 5000, months: 7 }, today);
    assert.equal(res.totalMonths, 999 * 12);
    assert.equal(res.capped, true);
    assert.equal(iso(res.echeance), "3019-01-01");
    const lim = r.computeRetention({ ...base, years: 999, months: 0 }, today);
    assert.equal(lim.capped, false);
    assert.equal(r.computeRetention({ ...base, years: 998, months: 24 }, today).capped, true);
  });

  it("ne jette pas : date invalide, vide, hors plage, jour du jour invalide", () => {
    for (const start of ["", "2025-02-30", "n'importe quoi", "0999-01-01", "275760-09-13", undefined]) {
      assert.equal(r.computeRetention({ ...base, start }, today), null);
    }
    assert.equal(r.computeRetention(base, new Date(NaN)), null);
    assert.equal(r.computeRetention({ ...base, years: NaN, months: Infinity, alertMonths: NaN }, today).totalMonths, 0);
  });

  it("durée 0 an 0 mois : état neutre, pas « échue »", () => {
    const res = r.computeRetention({ ...base, years: 0, months: 0 }, today);
    assert.equal(res.status, "no-duration");
    assert.notEqual(res.status, "expired");
  });

  const labels = (units: { years: string; months: string }) => ({
    headers: ["Label", "Start", "Period", "Fate", "End", "Status"],
    fate: { permanent: "P", destroy: "D", sample: "S", tbd: "?" },
    status: { ongoing: "ongoing", alert: "alert", expired: "expired", "no-duration": "period?" },
    units,
  });

  it("ignore les lignes vides (sans libellé ni date) dans le tri et le CSV", () => {
    const rows = [
      { id: 1, label: "", start: "", years: 3, months: 0, fate: "tbd" },
      { id: 2, label: "A", start: "2015-01-01", years: 5, months: 0, fate: "permanent" },
      { id: 3, label: "  ", start: " ", years: 0, months: 0, fate: "tbd" },
    ];
    assert.equal(r.isBlankRow(rows[0]), true);
    assert.equal(r.isBlankRow(rows[1]), false);
    const sorted = r.sortByDeadline(r.computeBatch(rows, 0, today));
    assert.equal(sorted[0].id, 2);
    const lines = r.batchToCsv(sorted, labels({ years: "y", months: "m" })).split("\r\n");
    assert.equal(lines.length, 2);
  });

  it("CSV en anglais : unités « y/m », durée plafonnée, pas d'échéance sans durée", () => {
    const rows = [
      { id: 1, label: "A", start: "2015-01-01", years: 5, months: 2, fate: "permanent" },
      { id: 2, label: "B", start: "2015-01-01", years: 0, months: 0, fate: "tbd" },
      { id: 3, label: "C", start: "2015-01-01", years: 2000, months: 0, fate: "tbd" },
    ];
    const csv = r.batchToCsv(r.computeBatch(rows, 0, today), labels({ years: "y", months: "m" }));
    const lines = csv.split("\r\n");
    assert.equal(lines[0], "Label;Start;Period;Fate;End;Status");
    assert.equal(lines[1], "A;2015-01-01;5y 2m;P;2020-03-01;expired");
    assert.equal(lines[2], "B;2015-01-01;0y 0m;?;;period?");
    assert.equal(lines[3], "C;2015-01-01;999y 0m;?;3014-01-01;ongoing");
    assert.ok(!csv.includes("5a"));
  });
});
