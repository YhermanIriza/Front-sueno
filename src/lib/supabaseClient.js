import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://jzvulrhmedqdvyxikqmb.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp6dnVscmhtZWRxZHZ5eGlrcW1iIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI2MjIzNDQsImV4cCI6MjA3ODE5ODM0NH0.lqwI35NeEABkG0U80vuJOTucVpI_JTNFZdHC40OMnV8";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
