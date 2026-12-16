# Lovable run kit

`apply-exactly.sql` is every file in `supabase/migrations` on `main`, in order, preceded by `DROP ... IF EXISTS` lines so it can be run in a fresh Lovable project after a ZIP import whether or not the import already created the tables. It is kept on this branch so the ZIP of `main` that Lovable imports is the app alone.
