"use client";

import { LoginForm } from "@/components/admin/LoginForm";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { SITE } from "@/constants/site";
import { useLanguage } from "@/hooks/useLanguage";
import { UtensilsCrossed } from "lucide-react";
import Link from "next/link";

interface AdminLoginCardProps {
  showConfigError: boolean;
  showAccessDenied?: boolean;
}

export function AdminLoginCard({
  showConfigError,
  showAccessDenied,
}: AdminLoginCardProps) {
  const { t } = useLanguage();
  const configError = showConfigError ? t.admin.configError : null;

  return (
    <div className="w-full max-w-md rounded-2xl border border-stone-200 bg-white p-8 shadow-xl dark:border-stone-800 dark:bg-stone-900">
      <div className="mb-6 flex justify-center">
        <LanguageSwitcher />
      </div>
      <div className="mb-8 text-center">
        <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-red-600 text-white">
          <UtensilsCrossed className="h-7 w-7" />
        </span>
        <h1 className="text-2xl font-bold text-stone-900 dark:text-white">
          {t.admin.loginTitle}
        </h1>
        <p className="mt-2 text-sm text-stone-500">{SITE.shortName}</p>
      </div>
      <LoginForm
        configError={configError}
        accessDenied={showAccessDenied}
      />
      <p className="mt-6 text-center text-sm text-stone-500">
        <Link href="/" className="text-orange-600 hover:underline">
          {t.admin.backToSite}
        </Link>
      </p>
    </div>
  );
}
