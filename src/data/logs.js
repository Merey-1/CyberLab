export const logChallenges = [
  { id: 'log-brute', title: 'Failed logins', task: 'Select every line that belongs to a password-guessing attack.',
    lines: ['Dec 14 09:01:12 web sshd: Accepted publickey for deploy from 10.0.0.8', 'Dec 14 09:14:01 web sshd: Failed password for root from 203.0.113.50', 'Dec 14 09:14:02 web sshd: Failed password for root from 203.0.113.50', 'Dec 14 09:14:03 web sshd: Failed password for admin from 203.0.113.50', 'Dec 14 09:30:44 web sshd: Failed password for maria from 10.0.0.23'],
    bad: [1, 2, 3], why: 'One external address tries privileged accounts every second. The single failure from an internal address looks like a typo.' },
  { id: 'log-sqli', title: 'SQL injection', task: 'Select the requests that attempt SQL injection.',
    lines: ['10.0.0.4 "GET /products?id=12 HTTP/1.1" 200', '198.51.100.7 "GET /products?id=12%27%20OR%201=1-- HTTP/1.1" 500', '10.0.0.9 "GET /search?q=union+station HTTP/1.1" 200', '198.51.100.7 "GET /products?id=1+UNION+SELECT+user,pass+FROM+users HTTP/1.1" 200'],
    bad: [1, 3], why: "An encoded quote with OR 1=1, and UNION SELECT, try to rewrite the query. A search for “union station” is harmless. A 200 on the last line means it may have worked." },
  { id: 'log-probe', title: 'Probing and odd status codes', task: 'Select the suspicious requests.',
    lines: ['192.0.2.66 "GET /.env HTTP/1.1" 404', '10.0.0.4 "GET /favicon.ico HTTP/1.1" 404', '192.0.2.66 "GET /../../etc/passwd HTTP/1.1" 400', '192.0.2.66 "GET /admin/ HTTP/1.1" 403', '10.0.0.9 "GET /old-page HTTP/1.1" 301'],
    bad: [0, 2, 3], why: 'One address hunts for secrets, tries path traversal and pokes at the admin area. A missing favicon and a redirect are routine.' },
]
