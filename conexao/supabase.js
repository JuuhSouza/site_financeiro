const SUPABASE_URL = 'https://smtovzsubegrhfcybdov.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_7Ej1d8CTojm1z1GjzXN_Dg_Tl_jHZhL';

export const clienteSupabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);