export const messages = {
  Request: [['POST /login HTTP/1.1', 'Request line: method, path and protocol version.'], ['Host: shop.example', 'Which site the request is for.'], ['Content-Type: application/x-www-form-urlencoded', 'Format of the body.'], ['Cookie: theme=dark', 'Data the browser sends back to the server.'], ['user=maria&password=example', 'Body: the submitted form data.']],
  Response: [['HTTP/1.1 301 Moved Permanently', 'Status line: protocol, code and reason.'], ['Location: https://shop.example/account', 'Where the client should go next.'], ['Set-Cookie: session=abc; HttpOnly; Secure', 'HttpOnly hides it from scripts; Secure limits it to HTTPS.']],
}
export const messageParts = {
  Request: [
    { label: 'Start Line', lines: messages.Request.slice(0, 1) },
    { label: 'Headers', lines: messages.Request.slice(1, 4) },
    { label: 'Body', lines: messages.Request.slice(4) },
  ],
  Response: [
    { label: 'Start Line', lines: messages.Response.slice(0, 1) },
    { label: 'Headers', lines: messages.Response.slice(1) },
    { label: 'Body', lines: [], emptyNote: 'No body — 301 redirects tell the browser where to go via the Location header.' },
  ],
}
export const statusCodes = [
  ['200', 'OK'],
  ['301', 'Moved Permanently'],
  ['400', 'Bad Request'],
  ['403', 'Forbidden'],
  ['404', 'Not Found'],
  ['500', 'Server Error'],
]
export const statusCategories = [
  { key: '2xx', label: '2xx Success' },
  { key: '3xx', label: '3xx Redirect' },
  { key: '4xx', label: '4xx Client Error' },
  { key: '5xx', label: '5xx Server Error' },
]
export const getStatusCategory = (code) => {
  const prefix = `${String(code)[0]}xx`
  return statusCategories.find((c) => c.key === prefix) ?? statusCategories[0]
}
export const methods = [
  ['GET', 'Read a resource'],
  ['POST', 'Submit or create'],
  ['PUT', 'Replace a resource'],
  ['DELETE', 'Remove a resource'],
]
export const reference = Object.fromEntries([...methods, ...statusCodes])

