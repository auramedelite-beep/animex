// Supabase Edge Function: Server-Side Round Verification & Anti-Cheat Resolution
// Deploy with: supabase functions deploy resolve-round

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.1';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, serviceKey);

    const { roomId } = await req.json();
    if (!roomId) {
      return new Response(JSON.stringify({ error: 'Missing roomId' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const { data: room, error } = await supabase
      .from('battle_rooms')
      .select('*')
      .eq('id', roomId)
      .single();

    if (error || !room) {
      return new Response(JSON.stringify({ error: 'Room not found' }), {
        status: 404,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Verify both players have locked in or deadline passed
    const deadlinePassed =
      room.round_deadline && new Date(room.round_deadline).getTime() <= Date.now();
    const hostChoice = room.host_choice ?? (deadlinePassed ? 'visible' : null);
    const guestChoice = room.guest_choice ?? (deadlinePassed ? 'visible' : null);

    if (!hostChoice || !guestChoice) {
      return new Response(
        JSON.stringify({ status: 'waiting_for_choices' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    return new Response(
      JSON.stringify({
        verified: true,
        roomId: room.id,
        round: room.current_round,
        hostChoice,
        guestChoice,
        seed: room.round_state?.seed,
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    return new Response(JSON.stringify({ error: String(err) }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
