import { createClient } from '@supabase/supabase-js';

const supabaseUrl = "https://shaoarrtdmfstcftjilw.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNoYW9hcnJ0ZG1mc3RjZnRqaWx3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQwMjIzOTEsImV4cCI6MjA4OTU5ODM5MX0.i-dxh-fwtPyngYpdar9BcoLR48Y0VC2ZQz6mk8zoh0c";

export const supabase = createClient(supabaseUrl, supabaseKey);