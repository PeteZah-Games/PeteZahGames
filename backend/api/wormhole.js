async function postToWormhole(path, body, secret) {
  const origin = (process.env.WORMHOLE_API_ORIGIN || 'https://wormhole-api.internetbowser.com').replace(/\/+$/, '');
  const response = await fetch(origin + path, {
    method: 'POST',
    headers: { Authorization: `Bearer ${secret}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    redirect: 'error',
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) {
    throw Object.assign(new Error('Wormhole request failed'), { status: response.status });
  }
  return response.json();
}

export async function wormholeSessionHandler(req, res) {
  res.set('Cache-Control', 'no-store');
  const secret = process.env.WORMHOLE_API_SECRET?.trim();
  if (!secret) return res.status(503).json({ error: 'not_configured' });
  if (!req.is('application/json')) return res.sendStatus(415);

  const createUser = async () => {
    const { id } = await postToWormhole('/v1/users', { remainingBytes: 10 * 1024 * 1024 }, secret);
    if (typeof id !== 'string' || !id.startsWith('usr_')) throw new Error('Invalid Wormhole user');
    req.session.wormholeUserId = id;
  };
  const createSession = () => postToWormhole('/v1/sessions', {
    userId: req.session.wormholeUserId,
    ttlSeconds: 3600,
  }, secret);

  try {
    const existingUser = req.session.wormholeUserId;
    if (!existingUser) await createUser();
    const { iframeUrl, expiresAt, expiresIn } = await createSession().catch(async (error) => {
      // A saved user can disappear when the operator switches Wormhole accounts.
      if (!existingUser || error.status !== 404) throw error;
      await createUser();
      return createSession();
    });
    if (new URL(iframeUrl).protocol !== 'https:' || !Number.isInteger(expiresIn) || expiresIn <= 0) {
      throw new Error('Invalid Wormhole session');
    }
    return res.json({ iframeUrl, expiresAt, expiresIn });
  } catch (error) {
    const status = error.status === 429 ? 429 : 502;
    return res.status(status).json({ error: 'session_unavailable' });
  }
}
