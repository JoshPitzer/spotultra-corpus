export function longDate(iso, dates) {
  return new Intl.DateTimeFormat(dates.locale, dates.format).format(new Date(`${iso}T00:00:00Z`));
}
