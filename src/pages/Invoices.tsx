import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

type Row = { id: string; number: string; amount_cents: number; status: string; company: string | null; account_manager: string | null };

export default function Invoices() {
  const [rows, setRows] = useState<Row[]>([]);

  useEffect(() => {
    supabase
      .from("invoice_summary")
      .select("id, number, amount_cents, status, company, account_manager")
      .order("number", { ascending: false })
      .then(({ data }) => setRows(data ?? []));
  }, []);

  async function send(id: string) {
    await supabase.functions.invoke("send-invoice", { body: { invoice_id: id } });
  }

  return (
    <main>
      <h2>Invoices</h2>
      <table>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id}>
              <td>{r.number}</td>
              <td>{r.company}</td>
              <td>{(r.amount_cents / 100).toFixed(2)}</td>
              <td>{r.status}</td>
              <td>{r.account_manager}</td>
              <td><button onClick={() => send(r.id)}>Send</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
