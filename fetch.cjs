const fs = require('fs');
const https = require('https');

const urls = {
  'janma.html': 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzY2OTQ5ZDI0ZmJkODRlMjliZWNkYjg1ZWJhZWEzNGY1EgsSBxDHvLDpmg8YAZIBIwoKcHJvamVjdF9pZBIVQhMyNDcxOTIzNzY0MTI2MzA1MDA3&filename=&opi=89354086',
  'matching.html': 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzQ0ODdkNzExNDQ4ZjRlMTlhZTJjZmQ5NmQ5MmFjYmY5EgsSBxDHvLDpmg8YAZIBIwoKcHJvamVjdF9pZBIVQhMyNDcxOTIzNzY0MTI2MzA1MDA3&filename=&opi=89354086',
  'gochar.html': 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2FkYmI3YTZkNDlmMTQxZDg4ZDMwMzQ3YTE4ODhiMWQ2EgsSBxDHvLDpmg8YAZIBIwoKcHJvamVjdF9pZBIVQhMyNDcxOTIzNzY0MTI2MzA1MDA3&filename=&opi=89354086'
};

for (const [filename, url] of Object.entries(urls)) {
  https.get(url, (res) => {
    const stream = fs.createWriteStream(filename);
    res.pipe(stream);
    stream.on('finish', () => console.log('Downloaded', filename));
  });
}
