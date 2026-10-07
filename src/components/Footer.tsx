import { profile } from '../data/portfolio'

export default function Footer() {
  const fullName = `${profile.firstName} ${profile.lastName}`
  return (
    <footer className="border-t border-white/10 px-6 py-10 text-center">
      <p className="font-semibold">{fullName}</p>
      <p className="mt-1 text-sm text-slate-400">{profile.title} | {profile.subtitle}</p>
      <div className="mt-4 flex justify-center gap-6 text-sm text-slate-400">
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-white">GitHub</a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white">LinkedIn</a>
        <a href={`mailto:${profile.email}`} className="hover:text-white">Email</a>
      </div>
      <p className="mt-6 text-xs text-slate-500">© {new Date().getFullYear()} {fullName}. All rights reserved.</p>
    </footer>
  )
}
