import AuthForm from "@/components/AuthForm";

export const metadata = { title: "Signup", robots: { index: false, follow: true } };

export default function Signup() {
  return <AuthForm signup />;
}
