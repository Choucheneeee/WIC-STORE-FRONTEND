import Accueil from "@/components/accueil/page";
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';

export default function AccueilPage() {
  const host = headers().get('host') || '';
  const hostWithoutPort = host.split(':')[0];
  const parts = hostWithoutPort.split('.');
  let subdomain = null;

  if (hostWithoutPort.endsWith('wic-mobile.com')) {
    if (parts.length >= 3) {
      const candidate = parts[0];
      if (candidate !== 'www' && candidate !== 'wic-mobile') {
        subdomain = candidate;
      }
    }
  }
  // Handle localhost subdomains (barisa.localhost)
  else if (hostWithoutPort.endsWith('.localhost')) {
    if (parts.length >= 2) {
      const candidate = parts[0];
      if (candidate !== 'www') {
        subdomain = candidate;
      }
    }
  }

  if (subdomain) {
    redirect(`/${subdomain}`);
  }

  return <Accueil />;
}
