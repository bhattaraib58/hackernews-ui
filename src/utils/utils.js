import { get as getHostName } from 'psl';

/**
 * Format a Hacker News timestamp relative to the current time.
 * @param {number} previousTime - Unix timestamp in seconds.
 * @returns {string} Rounded age in the largest applicable unit.
 */
export function getTimeDifference(previousTime) {
  const msPerMinute = 60 * 1000;
  const msPerHour = msPerMinute * 60;
  const msPerDay = msPerHour * 24;
  const msPerMonth = msPerDay * 30;
  const msPerYear = msPerDay * 365;

  const elapsed = Date.now() - previousTime * 1000;

  if (elapsed < msPerMinute) {
    return Math.round(elapsed / 1000) + ' seconds ago';
  } else if (elapsed < msPerHour) {
    return Math.round(elapsed / msPerMinute) + ' minutes ago';
  } else if (elapsed < msPerDay) {
    return Math.round(elapsed / msPerHour) + ' hours ago';
  } else if (elapsed < msPerMonth) {
    return Math.round(elapsed / msPerDay) + ' days ago';
  } else if (elapsed < msPerYear) {
    return Math.round(elapsed / msPerMonth) + ' months ago';
  }

  return Math.round(elapsed / msPerYear) + ' years ago';
}

/**
 * Extract a registrable domain for display beside a story.
 * @param {string} url - Story URL with or without a protocol.
 * @returns {string|null} Domain without subdomains, or null for an unknown suffix.
 */
export function extractHostname(url) {
  let hostname;

  // find & remove protocol (http, ftp, etc.) and get hostname
  if (url.indexOf('//') > -1) {
    hostname = url.split('/')?.[2] || '';
  } else {
    hostname = url.split('/')?.[0] || '';
  }

  // find & remove port number
  hostname = hostname.split(':')?.[0] || '';

  // find & remove "?"
  hostname = hostname.split('?')?.[0] || '';

  // get site name
  return getHostName(hostname);
}
