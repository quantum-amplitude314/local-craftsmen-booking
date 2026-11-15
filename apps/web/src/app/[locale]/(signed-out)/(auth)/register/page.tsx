import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";
import { AuthForm } from "@/components/auth-form";
import { RegisterForm } from "@/components/register-form";

export const generateMetadata = async (): Promise<Metadata> => {
  const t = await getTranslations("register");
  const metadata = { title: t("title"), description: t("description") };

  return metadata;
};

export default async function RegisterPage() {
  const t = await getTranslations("register");

  return (
    <>
      <h1 className="page-heading">{t("heading")}</h1>
      <p className="body-lead mt-4 mb-10 text-muted-foreground">{t("description")}</p>
      <Suspense fallback={<AuthForm mode="register" />}>
        <RegisterForm />
      </Suspense>
    </>
  );
}
