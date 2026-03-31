const { spawn } = require('child_process');

const url = 'https://www.youtube.com/watch?v=aqz-KE-bpKQ'; 
const formatId = '137';

const extractArgs = [
  '-j',
  '-f', `${formatId}+bestaudio[ext=m4a]/bestaudio/best`,
  url
];

const getJson = spawn('yt-dlp', extractArgs);
let jsonStr = '';

getJson.stdout.on('data', (chunk) => {
  jsonStr += chunk.toString();
});

getJson.on('close', (code) => {
  if (code !== 0) {
    console.error('yt-dlp error');
    return;
  }
  try {
    const info = JSON.parse(jsonStr);
    console.log('HAS requested_formats:', !!info.requested_formats);
    if (info.requested_formats) {
      console.log('requested_formats length:', info.requested_formats.length);
      console.log('Format 0 URL exists:', !!info.requested_formats[0].url, 'vcodec:', info.requested_formats[0].vcodec, 'acodec:', info.requested_formats[0].acodec);
      console.log('Format 1 URL exists:', !!info.requested_formats[1].url, 'vcodec:', info.requested_formats[1].vcodec, 'acodec:', info.requested_formats[1].acodec);
    } else {
      console.log('Single URL exists:', !!info.url);
      console.log('vcodec:', info.vcodec, 'acodec:', info.acodec);
    }
  } catch (e) {
    console.error('Parse error:', e.message);
  }
});
