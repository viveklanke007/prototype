export function cn(...classes: (string | undefined | null | false | Record<string, boolean>)[]) {
  return classes
    .map((c) => {
      if (!c) return "";
      if (typeof c === "string") return c;
      return Object.entries(c)
        .filter(([_, value]) => Boolean(value))
        .map(([key]) => key)
        .join(" ");
    })
    .filter(Boolean)
    .join(" ");
}

export function formatPrice(amount: number): string {
  if (amount >= 10000000) {
    const cr = (amount / 10000000).toFixed(2).replace(/\.00$/, "");
    return `₹${cr} Cr`;
  }
  if (amount >= 100000) {
    const lk = (amount / 100000).toFixed(2).replace(/\.00$/, "");
    return `₹${lk} Lakh`;
  }
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function getWhatsAppLink(phone: string, text: string): string {
  const cleanPhone = phone.replace(/[^0-9]/g, "");
  const encodedText = encodeURIComponent(text);
  return `https://wa.me/${cleanPhone}?text=${encodedText}`;
}
