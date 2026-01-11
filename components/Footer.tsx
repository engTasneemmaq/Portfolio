import { Container } from "@/components/Container";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 py-10 dark:border-zinc-800">
      <Container className="flex flex-col gap-3 text-sm text-zinc-600 dark:text-zinc-300 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {profile.name}.</p>
        <div className="flex gap-4">
          <a className="hover:underline" href={`mailto:${profile.email}`}>Email</a>
          <a className="hover:underline" href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="hover:underline" href={profile.links.github} target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </Container>
    </footer>
  );
}
