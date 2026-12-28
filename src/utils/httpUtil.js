import axios from 'axios';

import appConfig from 'appConfig';

const http = axios.create({
  baseURL: appConfig.baseApiURI,
  headers: {
    'Content-Type': 'application/json'
  }
});

/**
 * Send a GET request with optional query parameters.
 *
 * @param {string} url - Resource URL or path relative to the API base URL.
 * @param {object} [params={}] - Query parameters appended to the URL.
 * @param {import('axios').ResponseType} [responseType='json'] - Format used to read the response body.
 * @returns {Promise<import('axios').AxiosResponse>} The response with its body, status and headers.
 */
export function get(url, params = {}, responseType = 'json') {
  const request = {
    method: 'get',
    url: url,
    params: params,
    responseType
  };

  return http(request);
}

/**
 * Send a POST request with a request body.
 *
 * @param {string} url - Resource URL or path relative to the API base URL.
 * @param {object} [data={}] - Payload sent in the request body.
 * @param {import('axios').AxiosRequestConfig} [requestHeader] - Axios options merged into the request.
 * @returns {Promise<import('axios').AxiosResponse>} The response with its body, status and headers.
 */
export function post(url, data = {}, requestHeader) {
  const request = {
    method: 'post',
    url: url,
    data: data,
    ...(requestHeader || {})
  };

  return http(request);
}

/**
 * Send a PUT request with a request body.
 *
 * @param {string} url - Resource URL or path relative to the API base URL.
 * @param {object} [data={}] - Payload sent in the request body.
 * @returns {Promise<import('axios').AxiosResponse>} The response with its body, status and headers.
 */
export function put(url, data = {}) {
  const request = {
    method: 'put',
    url: url,
    data: data
  };

  return http(request);
}

/**
 * Send a DELETE request with a request body.
 *
 * @param {string} url - Resource URL or path relative to the API base URL.
 * @param {object} [data={}] - Payload sent in the request body.
 * @returns {Promise<import('axios').AxiosResponse>} The response with its body, status and headers.
 */
export function remove(url, data = {}) {
  const request = {
    method: 'delete',
    data,
    url
  };

  return http(request);
}

http.interceptors.response.use((response) => response, generateErrorHelper);

/**
 * Prefer the API message and preserve the original failure for diagnostics.
 * @param {import('axios').AxiosError} error - Failed request.
 * @returns {never} Always throws the normalized error.
 * @throws {Error} Request failure with the HTTP status and original response.
 */
export function generateErrorHelper(error) {
  const { status, data, config } = error.response ?? {};
  let payload = data;

  if (config?.responseType === 'arraybuffer') {
    try {
      payload = JSON.parse(new TextDecoder().decode(data));
    } catch {
      // Binary responses may have no JSON error body. Use the HTTP fallback.
    }
  }

  const details = payload?.data?.error ?? payload?.error ?? payload;
  const fallback = status === 401 ? 'Please sign in.' : error.message || 'Request failed';
  const message = typeof details === 'string' ? details : details?.message || fallback;

  throw Object.assign(new Error(message), {
    status,
    originalResponse: error,
    errors: { message, errorCode: details?.errorCode }
  });
}

/**
 * Replace colon-prefixed placeholders and append truthy query values without URL encoding.
 *
 * @param {string} str - Template containing placeholders such as :id.
 * @param {object|null} params - Case-insensitive placeholder values. Falsy values become empty strings.
 * @param {object} [queries={}] - Query parameters to append to the result.
 * @returns {string} The interpolated string with its optional query string.
 * @throws {TypeError} If the template is not a string.
 *
 * @example
 * interpolate('/users/:id', { id: 42 }, { page: 2 }); // '/users/42?page=2'
 */
export function interpolate(str, params, queries = {}) {
  if (typeof str !== 'string') {
    throw new TypeError('First Argument must be a string');
  }
  let formattedString = str;

  for (const [key, value] of Object.entries(params || {})) {
    const val = value || '';

    formattedString = formattedString.replace(new RegExp(':' + key + '\\b', 'gi'), val.toString());
  }

  if (Object.values(queries).filter((a) => a).length) {
    formattedString += '?';
    Object.entries(queries).forEach(([name, value]) => {
      if (name && value) {
        formattedString += `${name}=${value}&`;
      }
    });
    formattedString = formattedString.slice(0, formattedString.length - 1);
  }

  return formattedString;
}

export { http };
