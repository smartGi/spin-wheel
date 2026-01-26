import { createClient } from "@supabase/supabase-js";

const supabase_url = import.meta.env.supabase_url;
const supabase_key = import.meta.env.supabase_key;
export const supabase = createClient(supabase_url, supabase_key);
