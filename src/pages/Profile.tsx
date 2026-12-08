import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

type Profile = { id: string; full_name: string | null; email: string | null; phone: string | null; role: string };

export default function Profile() {
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    supabase.auth.getUser().then(async ({ data: { user } }) => {
      if (!user) return;
      const { data } = await supabase.from("profiles").select("*").eq("id", user.id).single();
      setProfile(data);
    });
  }, []);

  async function save() {
    if (!profile) return;
    await supabase.from("profiles").update(profile).eq("id", profile.id);
  }

  if (!profile) return <p>Sign in to see your profile.</p>;
  return (
    <main>
      <h2>Your profile</h2>
      <input value={profile.full_name ?? ""} onChange={(e) => setProfile({ ...profile, full_name: e.target.value })} />
      <input value={profile.phone ?? ""} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} />
      <p>Role: {profile.role}</p>
      <button onClick={save}>Save</button>
    </main>
  );
}
