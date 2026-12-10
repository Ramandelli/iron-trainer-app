/**
 * Cliente Supabase apontando para o backend do painel admin (iron-trainer-admin).
 * Estas credenciais são públicas (anon key) — seguras para embarcar no app.
 */
import { createClient } from '@supabase/supabase-js';

export const SUPABASE_URL = 'https://SEU-PROJETO.supabase.co';
export const SUPABASE_ANON_KEY =
  'SUA_CHAVE_SUPABASE_AQUI';

export const VALIDATE_PREMIUM_URL = `${SUPABASE_URL}/functions/v1/validate-premium`;

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: { persistSession: false },
});
