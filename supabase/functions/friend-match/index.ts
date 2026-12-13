import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.1';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': [
    'authorization',
    'apikey',
    'x-client-info',
    'content-type',
    'x-supabase-api-version',
    'x-supabase-client-platform',
    'x-supabase-client-platform-version',
    'x-supabase-client-runtime',
    'x-supabase-client-runtime-version',
  ].join(', '),
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const commandActions = new Set([
  'create',
  'join',
  'resume',
  'ready',
  'start',
  'choose',
  'acknowledge',
  'cancel',
  'rematch',
  'report',
]);

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
}

Deno.serve(async (request) => {
  if (request.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }
  if (request.method !== 'POST') {
    return jsonResponse({ ok: false, error: 'Use POST for friend-match requests.' }, 405);
  }

  const authorization = request.headers.get('Authorization') ?? '';
  const token = authorization.match(/^Bearer\s+(.+)$/i)?.[1];
  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const anonKey = Deno.env.get('SUPABASE_ANON_KEY');
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!supabaseUrl || !anonKey || !serviceRoleKey) {
    return jsonResponse({ ok: false, error: 'The friend-match server is not configured.' }, 500);
  }
  if (!token) {
    return jsonResponse({ ok: false, error: 'A valid signed-in session is required.' }, 401);
  }

  const authClient = createClient(supabaseUrl, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
  const { data: userData, error: authError } = await authClient.auth.getUser(token);
  if (authError || !userData.user) {
    return jsonResponse({ ok: false, error: 'Your session is invalid or expired.' }, 401);
  }

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return jsonResponse({ ok: false, error: 'A JSON object is required.' }, 400);
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return jsonResponse({ ok: false, error: 'The request body is not valid JSON.' }, 400);
  }

  const serviceClient = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });

  if (body.action === 'report') {
    if (typeof body.matchId !== 'string') {
      return jsonResponse({ ok: false, error: 'Match ID is required.' }, 400);
    }
    const payload = body.payload && typeof body.payload === 'object' && !Array.isArray(body.payload)
      ? body.payload as Record<string, unknown>
      : {};
    const { data, error } = await serviceClient.rpc('friend_match_submit_report', {
      p_player_id: userData.user.id,
      p_match_id: body.matchId,
      p_reason: typeof payload.reason === 'string' ? payload.reason : null,
    });
    if (error) return jsonResponse({ ok: false, error: error.message }, 500);
    return jsonResponse(data);
  }

  if (body.action === 'season') {
    const { data, error } = await serviceClient.rpc('friend_match_season_state', {
      p_player_id: userData.user.id,
    });
    if (error) {
      return jsonResponse({ ok: false, error: error.message }, 500);
    }
    return jsonResponse({ ok: true, season: data });
  }

  if (body.action === 'state') {
    if (typeof body.matchId !== 'string') {
      return jsonResponse({ ok: false, error: 'Match ID is required.' }, 400);
    }
    const { data, error } = await serviceClient.rpc('friend_match_state', {
      p_player_id: userData.user.id,
      p_match_id: body.matchId,
    });
    if (error) {
      return jsonResponse({ ok: false, error: error.message }, 403);
    }
    return jsonResponse({ ok: true, state: data });
  }

  if (typeof body.action !== 'string' || !commandActions.has(body.action)) {
    return jsonResponse({ ok: false, error: 'Unsupported friend-match action.' }, 400);
  }
  if (typeof body.requestId !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(body.requestId)) {
    return jsonResponse({ ok: false, error: 'A valid request ID is required.' }, 400);
  }

  const { data, error } = await serviceClient.rpc('friend_match_command', {
    p_player_id: userData.user.id,
    p_request_id: body.requestId,
    p_action: body.action,
    p_match_id: typeof body.matchId === 'string' ? body.matchId : null,
    p_room_code: typeof body.roomCode === 'string' ? body.roomCode : null,
    p_round_id: typeof body.roundId === 'string' ? body.roundId : null,
    p_state_version: typeof body.stateVersion === 'number' ? body.stateVersion : null,
    p_payload:
      body.payload && typeof body.payload === 'object' && !Array.isArray(body.payload)
        ? body.payload
        : {},
  });

  if (error) {
    return jsonResponse({ ok: false, error: error.message }, 500);
  }
  return jsonResponse(data);
});
