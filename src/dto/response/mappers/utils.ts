import type { Prisma } from "@prisma/client";

export function toIsoString(value: Date) {
  return value.toISOString();
}

export function toOptionalIsoString(value: Date | null) {
  return value ? value.toISOString() : null;
}

export function toDecimalString(value: Prisma.Decimal | number | string) {
  return value.toString();
}
