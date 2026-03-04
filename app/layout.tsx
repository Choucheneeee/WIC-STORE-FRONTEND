import { AuthProvider } from '@/context/AuthContext';
import AuthGuard from '@/components/AuthGuard';
import './globals.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

export const metadata = {
  title: 'WIC-STORE',
  description: 'Créez votre site professionnel',
  icons: {
    // ...
  },
  other: {
    'link:stylesheet': [
      'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.2/css/all.min.css',
    ],
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <AuthGuard>
            {children}
          </AuthGuard>
        </AuthProvider>
      </body>
    </html>
  );
}