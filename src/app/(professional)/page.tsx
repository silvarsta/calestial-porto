import { profile } from "@/content/profile";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center gap-2 px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">{profile.name}</h1>
      <p className="text-lg">{profile.role}</p>
      <p className="text-sm">Project foundation is ready.</p>
    </main>
  );
}
