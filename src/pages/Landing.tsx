import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export default function Landing() {
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [done, setDone] = useState(false);

  async function subscribe(e: React.FormEvent) {
    e.preventDefault();
    const { error } = await supabase.from("newsletter_signups").insert({ email, full_name: fullName });
    if (!error) setDone(true);
  }

  return (
    <main>
      <h1>Client Portal</h1>
      <p>Clients, invoices and receipts for small studios.</p>
      {done ? (
        <p>Thanks, you are on the list.</p>
      ) : (
        <form onSubmit={subscribe}>
          <input placeholder="Name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
          <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <button type="submit">Get updates</button>
        </form>
      )}
    </main>
  );
}
