import type { Metadata } from 'next';
import { Providers } from './providers';
import Navigation from '@/components/Navigation';
import { Box } from '@mui/material';

export const metadata: Metadata = {
  title: 'CartoonForge - AI Cartoon Ad Generator',
  description: 'Generate cartoon-style ads for your small business with AI',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <Navigation />
          <Box
            component="main"
            sx={{
              minHeight: '100vh',
              background: 'linear-gradient(180deg, #0a0a0f 0%, #1a1a2e 100%)',
              pt: 8,
            }}
          >
            {children}
          </Box>
        </Providers>
      </body>
    </html>
  );
}
