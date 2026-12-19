import { AuthCard } from "@/components/auth/AuthCard";
import { LoginForm } from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <AuthCard
      title="Welcome Back"
      subtitle="Sign in to access your saved outfits, orders, and Oyin Wallet."
      footerText="New to Oyinfab?"
      footerLinkLabel="Create an account"
      footerLinkHref="/register"
    >
      <LoginForm />
    </AuthCard>
  );
}
