"use client";

import Link from "next/link";
import { useAuthUser } from "@/lib/auth";

export default function AccountButton() {
  const user = useAuthUser();

  return (
    <Link href="/kirish" className="header-link">
      {user ? "Hisob" : "Kirish"}
    </Link>
  );
}
