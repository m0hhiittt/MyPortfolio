import { logos, type LogoKey } from '../data/images'

// A technology logo on a white rounded square.
export default function Logo({ name, size = 'h-12 w-12' }: { name: LogoKey; size?: string }) {
  return <img src={logos[name]} alt="" loading="lazy" decoding="async" className={`${size} rounded-xl bg-white object-contain p-1.5`} />
}
