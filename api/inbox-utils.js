export function isPromotional(headers) {
  const text = headers.toString("utf8");
  const hasUnsubscribe = /^list-unsubscribe\s*:/im.test(text);
  const hasBulkPrecedence = /^precedence\s*:[^\r\n]*\b(?:bulk|list|junk)\b/im.test(text);
  const yahooBulk = /^x-yahoofilteredbulk\s*:\s*\S/im.test(text);

  return hasUnsubscribe || hasBulkPrecedence || yahooBulk;
}

export function formatAddressList(addresses = []) {
  return (addresses || [])
    .map(({ name, address }) => {
      if (name && address) return `${name} <${address}>`;
      return name || address || "";
    })
    .filter(Boolean)
    .join(", ");
}
