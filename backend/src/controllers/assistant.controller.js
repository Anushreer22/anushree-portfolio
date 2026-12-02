import { generateGroundedAnswer } from '../services/assistant.service.js';

export async function chatWithAssistant(req, res, next) {
  try {
    const { message, stream } = req.body;
    const result = await generateGroundedAnswer(message);

    if (!stream) {
      return res.json({
        success: true,
        data: result,
      });
    }

    // Stream response via Server-Sent Events (SSE)
    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders?.();

    const words = result.answer.split(/(\s+)/);
    const chunkSize = 4;

    for (let i = 0; i < words.length; i += chunkSize) {
      if (res.writableEnded) break;
      const chunk = words.slice(i, i + chunkSize).join('');
      res.write(`data: ${JSON.stringify({ type: 'delta', text: chunk })}\n\n`);
      // Brief non-blocking tick for natural streaming feel
      await new Promise((r) => setTimeout(r, 12));
    }

    if (!res.writableEnded) {
      res.write(
        `data: ${JSON.stringify({
          type: 'sources',
          sources: result.sources,
          provider: result.provider,
        })}\n\n`
      );
      res.write(`data: ${JSON.stringify({ type: 'done' })}\n\n`);
      res.end();
    }
  } catch (error) {
    if (res.headersSent) {
      res.write(`data: ${JSON.stringify({ type: 'error', error: 'Assistant stream interrupted' })}\n\n`);
      return res.end();
    }
    next(error);
  }
}
