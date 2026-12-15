import { useAuth } from "../hooks/useAuth";

export default function ProfilePage() {
  const { user, isGuest } = useAuth();

  return (
    <section className="w-full max-w-2xl space-y-4 self-center rounded-2xl bg-white/95 p-5 shadow-lg sm:p-8">

      <h1 className="text-3xl font-bold">
        Your Profile
      </h1>

      <p>User ID: {user?.id}</p>

      <p>
        Account type:
        {isGuest ? " Guest" : " Registered"}
      </p>

      <p>
        Email: {user?.email || "Not linked"}
      </p>

    </section>
  );
}