export const formatCurrency = (value: number, decimals = 2): string =>
  `€${Number(value).toLocaleString('de-DE', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}`;
