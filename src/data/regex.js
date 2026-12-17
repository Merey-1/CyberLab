export const syntax = [['.', 'any character'], ['\\d \\w \\s', 'digit, word character, space'], ['[a-f]', 'one of a set'], ['* + ?', '0+, 1+, 0 or 1'], ['{2,4}', 'repeat 2 to 4 times'], ['^ $', 'start and end'], ['a|b', 'either']]
export const exercises = [
  { id: 're-ip', task: 'Match both IP addresses.', text: 'from 10.0.0.5 to 192.168.1.20 port 22', expected: ['10.0.0.5', '192.168.1.20'], hint: 'Digits and escaped dots: \\d+\\.', answer: '(\\d{1,3}\\.){3}\\d{1,3}' },
  { id: 're-status', task: 'Match only the 4xx status codes.', text: 'GET 200 POST 401 GET 404 PUT 500', expected: ['401', '404'], hint: 'A 4 followed by two digits, as a whole word.', answer: '\\b4\\d{2}\\b' },
  { id: 're-user', task: 'Match the usernames after "user=" (not the prefix).', text: 'user=admin ok; user=root fail', expected: ['admin', 'root'], hint: 'Use a lookbehind: (?<=...)', answer: '(?<=user=)\\w+' },
]
