import { useLocale } from "next-intl";

export function useIsRTL() {
  const locale = useLocale();
  return locale === "ar";
}

export function useDirectionalX(rtlValue: number, ltrValue: number): number {
  const isRTL = useIsRTL();
  return isRTL ? rtlValue : ltrValue;
}
