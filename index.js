import { createServer } from 'http';

const FULL_NAME = "Sounak Shome";
const DOB = "06072004";
const EMAIL = "sounakshome@gmail.com";
const ROLL_NUMBER = "22BLC1135";

function isNum(str) {
  return /^[0-9]+$/.test(str);
}

function isAlph(str) {
  return /^[a-zA-Z]+$/.test(str);
}

function altCap(str) {
  let result = '';
  let upper = true;
  for (let ch of str) {
    if (/[a-zA-Z]/.test(ch)) {
      result += upper ? ch.toUpperCase() : ch.toLowerCase();
      upper = !upper;
    }
  }
  return result;
}

const server = createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/bfhl') {
    let body = '';
    req.on('data', chunk => {
      body += chunk;
    });
    req.on('end', () => {
      try {
        const parsed = JSON.parse(body);
        const data = parsed.data;
        if (!Array.isArray(data)) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ is_success: false, message: "Invalid input: 'data' must be an array." }));
          return;
        }

        let odd_numbers = [];
        let even_numbers = [];
        let alphabets = [];
        let special_characters = [];
        let sum = 0;
        let alpha_concat = '';

        data.forEach(item => {
          const strItem = String(item);
          if (isNum(strItem)) {
            if (parseInt(strItem) % 2 === 0) {
              even_numbers.push(strItem);
            } else {
              odd_numbers.push(strItem);
            }
            sum += parseInt(strItem);
          } else if (isAlph(strItem)) {
            alphabets.push(strItem.toUpperCase());
            alpha_concat += strItem;
          } else {
            special_characters.push(strItem);
          }
        });

        let reversedAlpha = alpha_concat.split('').reverse().join('');
        let concat_string = altCap(reversedAlpha);

        const response = {
          is_success: true,
          user_id: `${FULL_NAME.toLowerCase()}_${DOB}`,
          email: EMAIL,
          roll_number: ROLL_NUMBER,
          odd_numbers,
          even_numbers,
          alphabets,
          special_characters,
          sum: sum.toString(),
          concat_string
        };
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(response));
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ is_success: false, message: "Server error" }));
      }
    });
  } else {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ message: 'Not found' }));
  }
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
