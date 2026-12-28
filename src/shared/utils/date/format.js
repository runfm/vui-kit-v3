import { DATE_TOKENS_UNICODE_LDML } from './constants/tokens.js';

const monthShortFormatter = new Intl.DateTimeFormat('ru-RU', { month: 'short' });
const monthLongFormatter = new Intl.DateTimeFormat('ru-RU', { month: 'long' });

const tokenFormatters = {
  [DATE_TOKENS_UNICODE_LDML.day_short]: (date) => String(date.getDate()),
  [DATE_TOKENS_UNICODE_LDML.day_long]: (date) => pad(date.getDate()),
  [DATE_TOKENS_UNICODE_LDML.month_number_short]: (date) => String(date.getMonth() + 1),
  [DATE_TOKENS_UNICODE_LDML.month_number_long]: (date) => pad(date.getMonth() + 1),
  [DATE_TOKENS_UNICODE_LDML.month_text_short]: (date) => monthShortFormatter.format(date),
  [DATE_TOKENS_UNICODE_LDML.month_text_long]: (date) => monthLongFormatter.format(date),
  [DATE_TOKENS_UNICODE_LDML.year_short]: (date) => pad(date.getFullYear() % 100),
  [DATE_TOKENS_UNICODE_LDML.year_long]: (date) => pad(date.getFullYear(), 4),
  [DATE_TOKENS_UNICODE_LDML.hour_short_ampm]: (date) => String(date.getHours() % 12 || 12),
  [DATE_TOKENS_UNICODE_LDML.hour_long_ampm]: (date) => pad(date.getHours() % 12 || 12),
  [DATE_TOKENS_UNICODE_LDML.hour_short_24]: (date) => String(date.getHours()),
  [DATE_TOKENS_UNICODE_LDML.hour_long_24]: (date) => pad(date.getHours()),
  [DATE_TOKENS_UNICODE_LDML.minute_short]: (date) => String(date.getMinutes()),
  [DATE_TOKENS_UNICODE_LDML.minute_long]: (date) => pad(date.getMinutes()),
  [DATE_TOKENS_UNICODE_LDML.second_short]: (date) => String(date.getSeconds()),
  [DATE_TOKENS_UNICODE_LDML.second_long]: (date) => pad(date.getSeconds()),
  [DATE_TOKENS_UNICODE_LDML.ms]: (date) => pad(date.getMilliseconds(), 3),
};

const tokens = Object.keys(tokenFormatters).sort((left, right) => right.length - left.length);

function pad(value, length = 2) {
  return String(value).padStart(length, '0');
}

export function formatDate(date, format) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    throw new TypeError('date must be a valid Date');
  }

  if (typeof format !== 'string') {
    throw new TypeError('format must be a string');
  }

  let result = '';
  let index = 0;

  while (index < format.length) {
    if (format[index] === "'") {
      if (format[index + 1] === "'") {
        result += "'";
        index += 2;
        continue;
      }

      index += 1;
      while (index < format.length) {
        if (format[index] === "'" && format[index + 1] === "'") {
          result += "'";
          index += 2;
        } else if (format[index] === "'") {
          index += 1;
          break;
        } else {
          result += format[index];
          index += 1;
        }
      }
      continue;
    }

    const token = tokens.find((candidate) => format.startsWith(candidate, index));
    if (token) {
      result += tokenFormatters[token](date);
      index += token.length;
    } else {
      result += format[index];
      index += 1;
    }
  }

  return result;
}
