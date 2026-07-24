import ModernLoginSignup from '@/components/ui/modern-login-signup';

export const metadata = {
  title: 'Sign In — Puzzle',
  description: 'Sign in or create your Puzzle account to manage API keys, usage analytics, and billing.',
};

export default function AuthPage() {
  return <ModernLoginSignup />;
}
