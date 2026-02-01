import fs from 'fs';
import path from 'path';

export async function GET() {
  try {
    const filePath = path.join(process.cwd(), 'lib', 'Kanapadava.mp3');
    const data = await fs.promises.readFile(filePath);

    return new Response(data, {
      status: 200,
      headers: {
        'Content-Type': 'audio/mpeg',
        'Cache-Control': 'public, max-age=0, must-revalidate',
      },
    });
  } catch (err) {
    return new Response('Not found', { status: 404 });
  }
}
