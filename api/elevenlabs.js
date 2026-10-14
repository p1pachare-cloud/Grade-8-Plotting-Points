// Vercel Serverless Function Proxy for ElevenLabs Text-to-Speech
// Keeps VITE_ELEVENLABS_API_KEY secure on the server

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { text, style = 'statement' } = req.body || {};

  if (!text) {
    return res.status(400).json({ error: 'Missing text parameter' });
  }

  const apiKey = process.env.ELEVENLABS_API_KEY || process.env.VITE_ELEVENLABS_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'ElevenLabs API key not configured on server' });
  }

  const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2'; // Alice
  const MODEL_ID = 'eleven_multilingual_v2';

  const STYLE_SETTINGS = {
    celebration:   { stability: 0.12, similarity_boost: 0.45, style: 0.75, use_speaker_boost: true },
    encouragement: { stability: 0.16, similarity_boost: 0.50, style: 0.65, use_speaker_boost: true },
    question:      { stability: 0.20, similarity_boost: 0.55, style: 0.55, use_speaker_boost: true },
    emphasis:      { stability: 0.16, similarity_boost: 0.50, style: 0.60, use_speaker_boost: true },
    thinking:      { stability: 0.24, similarity_boost: 0.60, style: 0.35, use_speaker_boost: true },
    statement:     { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
    instruction:   { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
  };

  const voiceSettings = STYLE_SETTINGS[style] || STYLE_SETTINGS.statement;

  try {
    const response = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}?output_format=mp3_44100_128`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'xi-api-key': apiKey,
        },
        body: JSON.stringify({
          text,
          model_id: MODEL_ID,
          voice_settings: voiceSettings,
        }),
      }
    );

    if (!response.ok) {
      const errText = await response.text();
      return res.status(response.status).json({ error: 'ElevenLabs API failure', details: errText });
    }

    const audioBuffer = await response.arrayBuffer();
    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=604800');
    return res.status(200).send(Buffer.from(audioBuffer));
  } catch (err) {
    return res.status(500).json({ error: 'Server error generating narration', message: err.message });
  }
}
