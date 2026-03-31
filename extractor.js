import { spawn } from 'child_process';

/**
 * Executes yt-dlp to fetch media metadata in JSON format.
 * @param {string} url - The target media URL.
 * @param {string} binaryPath - Path to yt-dlp binary.
 */
export async function getMetadata(url, binaryPath = 'yt-dlp') {
  return new Promise((resolve, reject) => {
    const process = spawn(binaryPath, [
      '--dump-json',
      '--flat-playlist',
      '--no-warnings',
      url
    ]);

    let stdout = '';
    let stderr = '';

    process.stdout.on('data', (data) => {
      stdout += data.toString();
    });

    process.stderr.on('data', (data) => {
      stderr += data.toString();
    });

    process.on('close', (code) => {
      if (code !== 0) {
        return reject(new Error(stderr || `Process exited with code ${code}`));
      }

      try {
        const raw = JSON.parse(stdout);
        const metadata = {
          id: raw.id,
          title: raw.title,
          uploader: raw.uploader || raw.channel,
          duration: raw.duration,
          thumbnail: raw.thumbnail,
          description: raw.description?.substring(0, 200) + '...',
          view_count: raw.view_count,
          upload_date: raw.upload_date,
          formats: (raw.formats || [])
            .filter(f => f.vcodec !== 'none' || f.acodec !== 'none')
            .map(f => ({
              id: f.format_id,
              quality: f.format_note || f.resolution,
              resolution: f.resolution || 'Audio',
              size: f.filesize || f.filesize_approx,
              format: f.ext,
              fps: f.fps,
              vcodec: f.vcodec,
              acodec: f.acodec
            }))
            .sort((a, b) => (b.size || 0) - (a.size || 0))
        };
        resolve(metadata);
      } catch (e) {
        reject(new Error('Failed to parse extraction manifest'));
      }
    });
  });
}
