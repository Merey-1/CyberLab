const q = (id, prompt, options, answer, why) => ({ id, prompt, options, answer, why })
export const httpChecks = [
  q('http-1', 'Which method normally only reads data?', ['POST', 'GET', 'DELETE'], 1, 'GET is defined as safe: it should not change server state.'),
  q('http-2', 'You are logged in but not allowed to see a page. Which status fits?', ['403', '404', '500'], 0, '403 means the server understood and refuses.'),
  q('http-3', 'Where does a login form normally put the password?', ['URL query', 'Request body over HTTPS', 'User-Agent header'], 1, 'URLs end up in logs and history; HTTPS encrypts the body in transit.'),
]
export const quiz = [
  q('net-1', 'Which port does HTTPS use by default?', ['21', '80', '443'], 2, '443 is HTTPS; 80 is plain HTTP.'),
  q('net-2', 'What does DNS do?', ['Encrypts traffic', 'Maps names to IP addresses', 'Blocks malware'], 1, 'DNS resolves domain names to addresses.'),
  q('web-1', 'What best prevents SQL injection?', ['Parameterized queries', 'Hiding errors', 'Using POST'], 0, 'Parameters keep input as data, never as SQL.'),
  q('web-2', 'What is cross-site scripting (XSS)?', ['Guessing passwords', 'Running attacker script in another user’s browser', 'Flooding a server'], 1, 'Escape output and use a Content Security Policy.'),
  q('auth-1', 'How should passwords be stored?', ['Encrypted', 'MD5 hash', 'Salted slow hash such as Argon2'], 2, 'Salt and slowness make cracking expensive.'),
  q('auth-2', 'Which adds a second authentication factor?', ['A longer password', 'An authenticator app code', 'A security question'], 1, 'The app proves something you have.'),
  q('vuln-1', 'Changing /invoice/41 to /42 shows another person’s data. This is…', ['Broken access control', 'Phishing', 'CSRF'], 0, 'The server must check ownership on every request.'),
  q('pt-1', 'What must you have before a penetration test?', ['A VPN', 'Written authorization and scope', 'An exploit kit'], 1, 'Testing without permission is illegal in most places.'),
]
