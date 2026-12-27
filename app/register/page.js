import PageHeader from "@/components/PageHeader";
import AuthForm from "@/components/AuthForm";

export default function RegisterPage() {
  return (
    <div>
      <PageHeader
        title="Create Account"
        subtitle="Join BloodLink as a donor or as someone who needs blood."
      />
      <div className="mx-auto max-w-md px-4 py-8">
        <AuthForm mode="register" />
      </div>
    </div>
  );
}