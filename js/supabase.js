import { showNotification } from "./notifications.js";
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

const SUPABASE_URL = "https://dvfsaroyphvofyfyoodk.supabase.co";

const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR2ZnNhcm95cGh2b2Z5Znlvb2RrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY0NzQxMDUsImV4cCI6MjExMjA1MDEwNX0.RWVU_RdPQY9p1I_oNsGQ_Yn3d_XNrhL_D7lqq1D1bLY";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);





export async function saveProfile(profileData) {
  const { data, error } = await supabase
    .from("profiles")
    .insert([profileData])
    .select();

  if (error) {
    console.error("Error saving profile:", error);
    showNotification(error.message, "error");
    return null;
}

  return data[0];
}

export async function fetchProfiles() {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching profiles:", error);
    return [];
  }

  return data;
}

//duplicate phone number been prevented
export async function phoneExists(phone) {
    const { data, error } = await supabase
        .from("profiles")
        .select("id")
        .eq("phone", phone)
        .maybeSingle();

    if (error) {
        console.error("Phone check error:", error);
        return null;
    }

    return data !== null;
}

// Listen for new profiles
export function listenForNewProfiles(callback) {
    const channel = supabase
        .channel("profiles-changes")
        .on(
            "postgres_changes",
            {
               event: "*",
                schema: "public",
                table: "profiles"
            },
            (payload) => {
                callback(payload);
            }
        )
        .subscribe();

    return channel;
}