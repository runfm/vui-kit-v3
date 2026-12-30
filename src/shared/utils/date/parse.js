import { DATE_TOKENS_UNICODE_LDML } from './constants/tokens.js';

const monthShortFormatter = new Intl.DateTimeFormat('ru-RU', { month: 'short', timeZone: 'UTC' });
const monthLongFormatter = new Intl.DateTimeFormat('ru-RU', { month: 'long', timeZone: 'UTC' });
const monthShortWithDayFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: '2-digit',
  month: 'short',
  timeZone: 'UTC',
});
const monthLongWithDayFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: '2-digit',
  month: 'long',
  timeZone: 'UTC',
});

const tokens = Object.values(DATE_TOKENS_UNICODE_LDML).sort((left, right) => right.length - left.length);
const monthNames = {
  [DATE_TOKENS_UNICODE_LDML.month_text_short]: getMonthNames(monthShortFormatter),
  [DATE_TOKENS_UNICODE_LDML.month_text_long]: getMonthNames(monthLongFormatter),
};
const monthNamesWithDay = {
  [DATE_TOKENS_UNICODE_LDML.month_text_short]: getMonthNames(monthShortWithDayFormatter),
  [DATE_TOKENS_UNICODE_LDML.month_text_long]: getMonthNames(monthLongWithDayFormatter),
};

function getMonthNames(formatter) {
  return Array.from({ length: 12 }, (_, month) => {
    const date = new Date(Date.UTC(2020, month, 1));
    const parts = formatter.formatToParts(date);
    return (parts.find((part) => part.type === 'month')?.value ?? formatter.format(date)).toLocaleLowerCase('ru-RU');
  });
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function getTokenPattern(token) {
  if (monthNames[token]) {
    const names = [...new Set([...monthNames[token], ...monthNamesWithDay[token]])];
    return `(${names.sort((left, right) => right.length - left.length).map(escapeRegExp).join('|')})`;
  }

  if (token === DATE_TOKENS_UNICODE_LDML.year_long) return '(\\d{4,})';
  if (token === DATE_TOKENS_UNICODE_LDML.year_short) return '(\\d{2})';
  if (token === DATE_TOKENS_UNICODE_LDML.ms) return '(\\d{3})';
  if (token.length === 2) return '(\\d{2})';
  return '(\\d{1,2})';
}

function getTokenValue(token, value) {
  if (monthNames[token]) {
    const monthName = value.toLocaleLowerCase('ru-RU');
    const standaloneMonth = monthNames[token].indexOf(monthName);
    if (standaloneMonth !== -1) return standaloneMonth + 1;
    return monthNamesWithDay[token].indexOf(monthName) + 1;
  }

  const number = Number(value);
  if (token === DATE_TOKENS_UNICODE_LDML.year_short) return 2000 + number;
  return number;
}

function getTokenField(token) {
  const fields = {
    [DATE_TOKENS_UNICODE_LDML.day_short]: 'day',
    [DATE_TOKENS_UNICODE_LDML.day_long]: 'day',
    [DATE_TOKENS_UNICODE_LDML.month_number_short]: 'month',
    [DATE_TOKENS_UNICODE_LDML.month_number_long]: 'month',
    [DATE_TOKENS_UNICODE_LDML.month_text_short]: 'month',
    [DATE_TOKENS_UNICODE_LDML.month_text_long]: 'month',
    [DATE_TOKENS_UNICODE_LDML.year_short]: 'year',
    [DATE_TOKENS_UNICODE_LDML.year_long]: 'year',
    [DATE_TOKENS_UNICODE_LDML.hour_short_ampm]: 'hour12',
    [DATE_TOKENS_UNICODE_LDML.hour_long_ampm]: 'hour12',
    [DATE_TOKENS_UNICODE_LDML.hour_short_24]: 'hour24',
    [DATE_TOKENS_UNICODE_LDML.hour_long_24]: 'hour24',
    [DATE_TOKENS_UNICODE_LDML.minute_short]: 'minute',
    [DATE_TOKENS_UNICODE_LDML.minute_long]: 'minute',
    [DATE_TOKENS_UNICODE_LDML.second_short]: 'second',
    [DATE_TOKENS_UNICODE_LDML.second_long]: 'second',
    [DATE_TOKENS_UNICODE_LDML.ms]: 'millisecond',
  };
  return fields[token];
}

export function parseDate(dateString, format) {
  if (typeof dateString !== 'string') {
    throw new TypeError('dateString must be a string');
  }

  if (typeof format !== 'string') {
    throw new TypeError('format must be a string');
  }

  let pattern = '';
  const matchedTokens = [];
  let index = 0;

  while (index < format.length) {
    if (format[index] === "'") {
      if (format[index + 1] === "'") {
        pattern += "'";
        index += 2;
        continue;
      }

      index += 1;
      while (index < format.length) {
        if (format[index] === "'" && format[index + 1] === "'") {
          pattern += "'";
          index += 2;
        } else if (format[index] === "'") {
          index += 1;
          break;
        } else {
          pattern += escapeRegExp(format[index]);
          index += 1;
        }
      }
      continue;
    }

    const token = tokens.find((candidate) => format.startsWith(candidate, index));
    if (token) {
      pattern += getTokenPattern(token);
      matchedTokens.push(token);
      index += token.length;
    } else {
      pattern += escapeRegExp(format[index]);
      index += 1;
    }
  }

  const match = new RegExp(`^${pattern}$`, 'iu').exec(dateString);
  if (!match || match[0].length !== dateString.length) return new Date(Number.NaN);

  const values = {};
  matchedTokens.forEach((token, tokenIndex) => {
    values[getTokenField(token)] = getTokenValue(token, match[tokenIndex + 1]);
  });

  const year = values.year ?? 1970;
  const month = values.month ?? 1;
  const day = values.day ?? 1;
  const hour = values.hour24 ?? values.hour12 ?? 0;
  const minute = values.minute ?? 0;
  const second = values.second ?? 0;
  const millisecond = values.millisecond ?? 0;

  if (
    month < 1 || month > 12 ||
    day < 1 || day > 31 ||
    (values.hour12 !== undefined && (values.hour12 < 1 || values.hour12 > 12)) ||
    hour < 0 || hour > 23 ||
    minute < 0 || minute > 59 ||
    second < 0 || second > 59 ||
    millisecond < 0 || millisecond > 999
  ) {
    return new Date(Number.NaN);
  }

  const date = new Date(0);
  date.setFullYear(year, month - 1, day);
  date.setHours(hour, minute, second, millisecond);

  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day ||
    date.getHours() !== hour ||
    date.getMinutes() !== minute ||
    date.getSeconds() !== second ||
    date.getMilliseconds() !== millisecond
  ) {
    return new Date(Number.NaN);
  }

  return date;
}
