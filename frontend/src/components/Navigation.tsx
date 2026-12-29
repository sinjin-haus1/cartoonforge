'use client';

import { AppBar, Toolbar, Typography, Button, Box, Container } from '@mui/material';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

const navItems = [
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'Create Ad', href: '/create' },
  { label: 'Videos', href: '/videos' },
  { label: 'Accounts', href: '/accounts' },
];

export default function Navigation() {
  const pathname = usePathname();

  return (
    <AppBar
      position="fixed"
      sx={{
        background: 'rgba(10, 10, 15, 0.8)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(168, 85, 247, 0.2)',
        boxShadow: '0 0 30px rgba(168, 85, 247, 0.1)',
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ gap: 2 }}>
          <Link href="/" style={{ textDecoration: 'none', flexGrow: 1 }}>
            <Typography
              variant="h5"
              sx={{
                background: 'linear-gradient(135deg, #a855f7 0%, #06b6d4 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontWeight: 800,
                letterSpacing: '-0.5px',
              }}
            >
              CartoonForge
            </Typography>
          </Link>

          <Box sx={{ display: 'flex', gap: 1 }}>
            {navItems.map((item) => (
              <Button
                key={item.href}
                component={Link}
                href={item.href}
                sx={{
                  color: pathname === item.href ? '#a855f7' : 'text.secondary',
                  borderBottom: pathname === item.href ? '2px solid #a855f7' : 'none',
                  borderRadius: 0,
                  px: 2,
                  '&:hover': {
                    color: '#a855f7',
                    background: 'transparent',
                  },
                }}
              >
                {item.label}
              </Button>
            ))}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
