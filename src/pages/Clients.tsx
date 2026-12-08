import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

type Client = { id: string; company: string; contact_name: string | null; contact_email: string | null };

export default function Clients() {
  const [clients, setClients] = useState<Client[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    supabase
      .from("clients")
      .select("id, company, contact_name, contact_email")
      .order("company")
      .then(({ data }) => setClients(data ?? []));
  }, []);

  async function runSearch(q: string) {
    setSearch(q);
    if (!q) return;
    const { data } = await supabase.rpc("search_clients", { search: q });
    setClients((data as Client[]) ?? []);
  }

  async function addClient(company: string) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    await supabase.from("clients").insert({ company, owner_id: user.id });
  }

  return (
    <main>
      <h2>Clients</h2>
      <input placeholder="Search clients" value={search} onChange={(e) => runSearch(e.target.value)} />
      <button onClick={() => addClient(prompt("Company name") ?? "")}>Add client</button>
      <ul>
        {clients.map((c) => (
          <li key={c.id}>{c.company} · {c.contact_name} · {c.contact_email}</li>
        ))}
      </ul>
    </main>
  );
}
