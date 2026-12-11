import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(url && anonKey);

// Anon key only. Safe to ship: Row Level Security allows INSERT but never SELECT.
export const supabase = isSupabaseConfigured
  ? createClient(url, anonKey, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } })
  : null;

export async function submitRsvp({ guestName, attending, guestCount, phone, message }) {
  if (!supabase) throw new Error('RSVP is not available yet. Please contact us directly.');
  try {
    // No .select() on purpose: guests have no read access under RLS.
    const { error } = await supabase.from('wedding_rsvps').insert({
      guest_name: guestName.trim(),
      attending,
      guest_count: attending ? guestCount : 0,
      phone: phone.trim() || null,
      message: message.trim() || null,
    });
    if (error) {
      if (error.code === '23514') throw new Error('Some details were not accepted. Please check the form and try again.');
      throw new Error('We could not save your RSVP. Please try again in a moment.');
    }
  } catch (err) {
    if (err instanceof Error && !/fetch|network/i.test(err.message)) throw err;
    throw new Error('Connection problem. Please check your internet and try again.');
  }
}
