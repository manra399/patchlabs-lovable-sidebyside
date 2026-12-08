import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export default function Receipts() {
  const [files, setFiles] = useState<string[]>([]);

  async function load() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    const { data } = await supabase.storage.from("receipts").list(`users/${user.id}`);
    setFiles((data ?? []).map((f) => f.name));
  }

  useEffect(() => { load(); }, []);

  async function upload(file: File) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    await supabase.storage.from("receipts").upload(`users/${user.id}/${file.name}`, file, { upsert: true });
    load();
  }

  return (
    <main>
      <h2>Receipts</h2>
      <input type="file" onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
      <ul>{files.map((f) => <li key={f}>{f}</li>)}</ul>
    </main>
  );
}
