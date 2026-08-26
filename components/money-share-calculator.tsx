"use client";

import { FormEvent, useMemo, useState } from "react";
import {
  calculateShare,
  formatBaht,
  type ShareResult,
} from "@/lib/calculate-share";

const fieldClass =
  "w-full border border-slate-700 bg-[#070b14] px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500";

function parseMoney(value: string) {
  const normalized = value.replace(/,/g, "").trim();
  if (normalized === "") return 0;
  return Number(normalized);
}

export default function MoneyShareCalculator() {
  const [amount, setAmount] = useState("");
  const [people, setPeople] = useState("");
  const [tipPercent, setTipPercent] = useState("");
  const [fee, setFee] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState<ShareResult | null>(null);
  const [copied, setCopied] = useState(false);

  const summaryText = useMemo(() => {
    if (!result) return "";
    return [
      `ยอดเงิน ${formatBaht(result.baseAmount)} บาท`,
      result.tipAmount > 0 ? `ทิป ${formatBaht(result.tipAmount)} บาท` : null,
      result.fee > 0 ? `ค่าบริการ ${formatBaht(result.fee)} บาท` : null,
      `รวมสุทธิ ${formatBaht(result.totalAmount)} บาท`,
      `หาร ${result.people} คน`,
      `คนละ ${formatBaht(result.perPerson)} บาท`,
    ]
      .filter(Boolean)
      .join(" | ");
  }, [result]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setCopied(false);

    const parsedAmount = parseMoney(amount);
    const parsedPeople = Number(people);
    const parsedTip = tipPercent.trim() === "" ? 0 : Number(tipPercent);
    const parsedFee = parseMoney(fee);

    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      setResult(null);
      setError("กรุณากรอกจำนวนเงินที่มากกว่า 0");
      return;
    }
    if (!Number.isInteger(parsedPeople) || parsedPeople < 1) {
      setResult(null);
      setError("จำนวนคนต้องเป็นจำนวนเต็มอย่างน้อย 1 คน");
      return;
    }
    if (!Number.isFinite(parsedTip) || parsedTip < 0) {
      setResult(null);
      setError("ทิปต้องเป็นตัวเลขไม่ติดลบ");
      return;
    }
    if (!Number.isFinite(parsedFee) || parsedFee < 0) {
      setResult(null);
      setError("ค่าบริการต้องเป็นตัวเลขไม่ติดลบ");
      return;
    }

    setError("");
    setResult(
      calculateShare({
        amount: parsedAmount,
        people: parsedPeople,
        tipPercent: parsedTip,
        fee: parsedFee,
      }),
    );
  }

  function handleReset() {
    setAmount("");
    setPeople("");
    setTipPercent("");
    setFee("");
    setError("");
    setResult(null);
    setCopied(false);
  }

  async function handleCopy() {
    if (!summaryText) return;
    await navigator.clipboard.writeText(summaryText);
    setCopied(true);
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 w-full text-left">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block sm:col-span-2">
          <span className="mb-2 block text-sm text-slate-300">
            จำนวนเงินทั้งหมด (บาท)
          </span>
          <input
            type="number"
            inputMode="decimal"
            min="0"
            step="0.01"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            placeholder="0.00"
            className={fieldClass}
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm text-slate-300">จำนวนคน</span>
          <input
            type="number"
            inputMode="numeric"
            min="1"
            step="1"
            value={people}
            onChange={(event) => setPeople(event.target.value)}
            placeholder="2"
            className={fieldClass}
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm text-slate-300">ทิป (%)</span>
          <input
            type="number"
            inputMode="decimal"
            min="0"
            step="0.1"
            value={tipPercent}
            onChange={(event) => setTipPercent(event.target.value)}
            placeholder="0"
            className={fieldClass}
          />
        </label>

        <label className="block sm:col-span-2">
          <span className="mb-2 block text-sm text-slate-300">
            ค่าบริการเพิ่มเติม (บาท)
          </span>
          <input
            type="number"
            inputMode="decimal"
            min="0"
            step="0.01"
            value={fee}
            onChange={(event) => setFee(event.target.value)}
            placeholder="0.00"
            className={fieldClass}
          />
        </label>
      </div>

      {error ? (
        <p className="mt-4 border border-red-500/40 bg-red-950/40 px-4 py-3 text-sm text-red-300">
          {error}
        </p>
      ) : null}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          className="inline-flex flex-1 items-center justify-center border border-blue-500 bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-blue-500"
        >
          คำนวณ
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center justify-center border border-slate-600 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-blue-500 hover:text-white"
        >
          ล้างข้อมูล
        </button>
      </div>

      {result ? (
        <div className="ms-enter mt-8 border border-blue-500/30 bg-blue-950/20 p-6">
          <p className="text-sm font-medium text-blue-400">ผลลัพธ์</p>
          <p className="mt-3 text-3xl font-semibold tracking-tight text-white">
            คนละ {formatBaht(result.perPerson)} บาท
          </p>
          <dl className="mt-6 grid gap-3 text-sm text-slate-300 sm:grid-cols-2">
            <div className="flex justify-between gap-4 border-b border-slate-800 pb-2">
              <dt>ยอดเงิน</dt>
              <dd className="text-white">{formatBaht(result.baseAmount)} บาท</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-slate-800 pb-2">
              <dt>ทิป</dt>
              <dd className="text-white">{formatBaht(result.tipAmount)} บาท</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-slate-800 pb-2">
              <dt>ค่าบริการ</dt>
              <dd className="text-white">{formatBaht(result.fee)} บาท</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-slate-800 pb-2">
              <dt>รวมสุทธิ</dt>
              <dd className="text-white">{formatBaht(result.totalAmount)} บาท</dd>
            </div>
            <div className="flex justify-between gap-4 sm:col-span-2">
              <dt>จำนวนคน</dt>
              <dd className="text-white">{result.people} คน</dd>
            </div>
          </dl>
          {result.remainderSatang > 0 ? (
            <p className="mt-4 text-xs leading-relaxed text-slate-500">
              ปัดขึ้นเป็นสตางค์เพื่อให้หารลงตัว ยอดรวมที่เก็บได้จึงมากกว่ายอดจริง{" "}
              {result.remainderSatang} สตางค์
            </p>
          ) : null}
          <button
            type="button"
            onClick={handleCopy}
            className="mt-5 inline-flex border border-slate-600 px-4 py-2 text-sm text-slate-200 transition hover:border-blue-500 hover:text-white"
          >
            {copied ? "คัดลอกแล้ว" : "คัดลอกผลลัพธ์"}
          </button>
        </div>
      ) : null}
    </form>
  );
}
