import PageHeader from "@/components/PageHeader";
import AuthForm from "@/components/AuthForm";

export default function LoginPage() {
  return (
    <div>
      <PageHeader title="Login" subtitle="Welcome back. Login to your account." />
      <div className="mx-auto max-w-md px-4 py-8">
        <AuthForm mode="login" />
      </div>
    </div>
  );
}