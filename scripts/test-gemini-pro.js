const https = require('https');
const fs = require('fs');

const env = fs.readFileSync('.env', 'utf8');
const keyMatch = env.match(/GEMINI_API_KEY=([^\r\n]+)/);
const apiKey = keyMatch ? keyMatch[1].trim() : '';

function testModel(modelName) {
  const payload = JSON.stringify({
    contents: [
      {
        parts: [
          {
            text: 'Output valid JSON: {"model": "' + modelName + '", "status": "active"}'
          }
        ]
      }
    ],
    generationConfig: {
      responseMimeType: 'application/json'
    }
  });

  const req = https.request(
    `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(payload)
      }
    },
    (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        console.log(`[${modelName}] Status: ${res.statusCode}`);
        if (res.statusCode === 200) {
          try {
            const parsed = JSON.parse(data);
            console.log(`[${modelName}] Success:`, parsed.candidates[0].content.parts[0].text);
          } catch(e) { console.log(data.slice(0, 200)); }
        } else {
          console.log(`[${modelName}] Error:`, data.slice(0, 150));
        }
      });
    }
  );
  req.on('error', err => console.error(modelName, err.message));
  req.write(payload);
  req.end();
}

testModel('gemini-3.8-flash');
setTimeout(() => testModel('gemini-flash-latest'), 1000);
setTimeout(() => testModel('gemini-pro-latest'), 2000);
