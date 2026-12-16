import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import type { Jurusan, InfoJurusan, JurusanId } from "./jurusan";

export const getMajorDetail = createServerFn({ method: "GET" })
  .inputValidator(z.object({ id: z.string() }))
  .handler(async ({ data }): Promise<{ major: Jurusan; details: InfoJurusan } | null> => {
    const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
    const client = createClient(process.env["SUPABASE_URL"]!, key, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: { fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) headers.delete("Authorization");
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      } },
    });
    const { data: row, error } = await client.from("major_catalog").select("major,details").eq("id", data.id).maybeSingle();
    if (error) throw new Error("Informasi jurusan belum dapat dimuat. Coba kembali.");
    return row ? { major: row.major as unknown as Jurusan, details: row.details as unknown as InfoJurusan } : null;
  });
