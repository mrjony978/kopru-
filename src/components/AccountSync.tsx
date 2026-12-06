"use client";

import { useEffect } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { setAuthUser } from "@/lib/auth";
import { getCurrentProgress, replaceProgress, setSaveHandler, type Progress } from "@/lib/progress";
import { getSupabase } from "@/lib/supabase";

// Hisob kirganda progressni bulutdan yuklaydi, o'zgarishlarni esa bulutga saqlaydi.
export default function AccountSync() {
  useEffect(() => {
    const maybeClient = getSupabase();
    if (!maybeClient) return;
    const client: SupabaseClient = maybeClient;

    let userId: string | null = null;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const saveRemote = async (id: string, progress: Progress) => {
      await client.from("progress").upsert({
        user_id: id,
        data: progress,
        updated_at: new Date().toISOString(),
      });
    };

    const loadRemote = async (id: string) => {
      const { data, error } = await client.from("progress").select("data").eq("user_id", id).maybeSingle();
      if (error) return;

      if (data?.data) {
        replaceProgress(data.data as Progress);
      } else {
        // Birinchi kirishda qurilmadagi progress bulutga yuboriladi.
        await saveRemote(id, getCurrentProgress());
      }
    };

    const scheduleSave = (progress: Progress) => {
      if (!userId) return;
      const id = userId;
      clearTimeout(timer);
      timer = setTimeout(() => {
        void saveRemote(id, progress);
      }, 800);
    };

    const applyUser = (id: string | null, email: string | null) => {
      userId = id;
      setSaveHandler(id ? scheduleSave : null);
      setAuthUser(id ? { id, email } : null);
      if (id) void loadRemote(id);
    };

    client.auth.getSession().then(({ data }) => {
      const user = data.session?.user;
      applyUser(user?.id ?? null, user?.email ?? null);
    });

    const { data: listener } = client.auth.onAuthStateChange((_event, session) => {
      const user = session?.user;
      applyUser(user?.id ?? null, user?.email ?? null);
    });

    return () => {
      listener.subscription.unsubscribe();
      clearTimeout(timer);
      setSaveHandler(null);
    };
  }, []);

  return null;
}
