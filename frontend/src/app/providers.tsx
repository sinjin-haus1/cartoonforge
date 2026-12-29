'use client';

import { ApolloProvider } from '@apollo/client';
import ThemeRegistry from '@/lib/theme';
import apolloClient from '@/lib/apollo-client';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ApolloProvider client={apolloClient}>
      <ThemeRegistry>{children}</ThemeRegistry>
    </ApolloProvider>
  );
}
