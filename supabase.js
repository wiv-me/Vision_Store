const SUPABASE_URL = "https://scykglvnrbwcxwkkvezs.supabase.co";

const SUPABASE_ANON_KEY = "sb_publishable_fJqVROd4jF-i99g2xjIxGg_aUFt3rrt";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);

window.supabaseClient = supabaseClient;
console.log("VISION Store: Supabase connected.");