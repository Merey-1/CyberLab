export const messages = {
  Request: [['POST /login HTTP/1.1', 'Request line: method, path and protocol version.'], ['Host: shop.example', 'Which site the request is for.'], ['Content-Type: application/x-www-form-urlencoded', 'Format of the body.'], ['Cookie: theme=dark', 'Data the browser sends back to the server.'], ['user=maria&password=example', 'Body: the submitted form data.']],
  Response: [['HTTP/1.1 301 Moved Permanently', 'Status line: protocol, code and reason.'], ['Location: https://shop.example/account', 'Where the client should go next.'], ['Set-Cookie: session=abc; HttpOnly; Secure', 'HttpOnly hides it from scripts; Secure limits it to HTTPS.']],
}
export const statusCodes = [
  ['200', 'OK'],
  ['301', 'Moved Permanently'],
  ['400', 'Bad Request'],
  ['403', 'Forbidden'],
  ['404', 'Not Found'],
  ['500', 'Server Error'],
]
export const methods = [
  ['GET', 'Read a resource'],
  ['POST', 'Submit or create'],
  ['PUT', 'Replace a resource'],
  ['DELETE', 'Remove a resource'],
]
export const reference = Object.fromEntries([...methods, ...statusCodes])

