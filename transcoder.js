import { spawn } from 'child_process';

/**
 * Pipes media from yt-dlp through FFmpeg directly to the Express response.
 */
export async function streamMedia(url, formatId, mode, res, ytPath = 'yt-dlp', ffPath = 'ffmpeg') {
  const isAudio = mode === 'audio';

  res.setHeader('Content-Disposition', `attachment; filename="cyberdown_${Date.now()}.${isAudio ? 'mp3' : 'mp4'}"`);
  res.setHeader('Content-Type', isAudio ? 'audio/mpeg' : 'video/mp4');
  res.setHeader('Transfer-Encoding', 'chunked');

  const extractArgs = [
    '-j',
    '-f', isAudio ? 'bestaudio' : (formatId ? `${formatId}+bestaudio[ext=m4a]/bestaudio/best` : 'bestvideo+bestaudio/best'),
    url
  ];

  let audioBitrate = '320k';
  if (formatId === 'audio_120') audioBitrate = '120k';
  else if (formatId === 'audio_360') audioBitrate = '360k';

  const getJson = spawn(ytPath, extractArgs);
  let jsonStr = '';

  getJson.stdout.on('data', (chunk) => {
    jsonStr += chunk.toString();
  });

  getJson.on('close', (code) => {
    if (code !== 0) {
      console.error('yt-dlp error fetching URLs');
      if (!res.headersSent) res.end();
      return;
    }

    try {
      const info = JSON.parse(jsonStr);
      let ffmpegArgs = [];

      if (isAudio) {
        ffmpegArgs = [
          '-i', info.url,
          '-vn',
          '-ab', audioBitrate,
          '-f', 'mp3',
          'pipe:1'
        ];
      } else {
        if (info.requested_formats && info.requested_formats.length > 1) {
          const vIdx = info.requested_formats.findIndex(f => f.vcodec !== 'none');
          const aIdx = info.requested_formats.findIndex(f => f.acodec !== 'none');
          const vUrl = info.requested_formats[vIdx !== -1 ? vIdx : 0].url;
          const aUrl = info.requested_formats[aIdx !== -1 ? aIdx : 1].url;
          
          ffmpegArgs = [
            '-i', vUrl,
            '-i', aUrl,
            '-map', '0:v',
            '-map', '1:a',
            '-c:v', 'copy',
            '-c:a', 'aac',
            '-f', 'mp4',
            '-movflags', 'frag_keyframe+empty_moov+faststart',
            'pipe:1'
          ];
        } else {
          ffmpegArgs = [
            '-i', info.url || info.requested_formats?.[0]?.url,
            '-c', 'copy',
            '-f', 'mp4',
            '-movflags', 'frag_keyframe+empty_moov+faststart',
            'pipe:1'
          ];
        }
      }

      const transcoder = spawn(ffPath, ffmpegArgs);
      transcoder.stdout.pipe(res);

      transcoder.on('error', (err) => {
        console.error('Transcoder error:', err);
        if (!res.headersSent) res.end();
      });

      res.on('close', () => {
        transcoder.kill('SIGKILL');
      });

    } catch (e) {
      console.error('JSON parsing failed:', e);
      if (!res.headersSent) res.end();
    }
  });

  getJson.on('error', (err) => {
    if (!res.headersSent) res.end();
  });

  res.on('close', () => {
    getJson.kill('SIGKILL');
  });
}
