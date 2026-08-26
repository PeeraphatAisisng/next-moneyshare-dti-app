export type ShareInput = {
  amount: number;
  people: number;
  tipPercent: number;
  fee: number;
};

export type ShareResult = {
  baseAmount: number;
  tipAmount: number;
  fee: number;
  totalAmount: number;
  people: number;
  perPerson: number;
  remainderSatang: number;
};

export function round2(value: number) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function formatBaht(value: number) {
  return value.toLocaleString("th-TH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function calculateShare(input: ShareInput): ShareResult {
  const amount = round2(input.amount);
  const fee = round2(input.fee);
  const tipAmount = round2(amount * (input.tipPercent / 100));
  const totalAmount = round2(amount + tipAmount + fee);
  const cents = Math.round(totalAmount * 100);
  const perPersonCents = Math.ceil(cents / input.people);
  const remainderSatang = (perPersonCents * input.people) - cents;

  return {
    baseAmount: amount,
    tipAmount,
    fee,
    totalAmount,
    people: input.people,
    perPerson: perPersonCents / 100,
    remainderSatang,
  };
}
