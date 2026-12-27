import { redirect } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import AuthForm from "@/components/AuthForm";
import { getSession } from "@/lib/auth";

export default async function LoginPage() {
  const session = await getSession();
  if (session) redirect("/");

  return (
    <div>
      <PageHeader title="Login" subtitle="Welcome back. Login to your account." />
      <div className="mx-auto max-w-md px-4 py-8">
        <AuthForm mode="login" />
      </div>
    </div>
  );
}