'use client';

import {
  Box,
  Container,
  Typography,
  Button,
  Card,
  CardContent,
  Stack,
  Chip,
} from '@mui/material';
import Link from 'next/link';

const features = [
  {
    icon: '🎨',
    title: 'AI-Powered Creativity',
    description: 'Describe your product and our AI creates stunning cartoon ads instantly.',
  },
  {
    icon: '📱',
    title: 'Multi-Platform Ready',
    description: 'Optimized for TikTok, Instagram Reels, and YouTube Shorts.',
  },
  {
    icon: '⚡',
    title: 'Lightning Fast',
    description: 'From description to published ad in under 2 minutes.',
  },
  {
    icon: '💰',
    title: '4.2x ROAS Boost',
    description: 'Cartoon style ads are trending with exceptional return on ad spend.',
  },
];

export default function HomePage() {
  return (
    <Box>
      <Box
        sx={{
          minHeight: '80vh',
          display: 'flex',
          alignItems: 'center',
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: '20%',
            left: '10%',
            width: '400px',
            height: '400px',
            background: 'radial-gradient(circle, rgba(168, 85, 247, 0.3) 0%, transparent 70%)',
            filter: 'blur(60px)',
            animation: 'pulse 4s ease-in-out infinite',
          },
          '&::after': {
            content: '""',
            position: 'absolute',
            bottom: '20%',
            right: '10%',
            width: '300px',
            height: '300px',
            background: 'radial-gradient(circle, rgba(6, 182, 212, 0.3) 0%, transparent 70%)',
            filter: 'blur(60px)',
            animation: 'pulse 4s ease-in-out infinite 2s',
          },
          '@keyframes pulse': {
            '0%, 100%': { opacity: 0.5, transform: 'scale(1)' },
            '50%': { opacity: 0.8, transform: 'scale(1.1)' },
          },
        }}
      >
        <Container maxWidth="lg">
          <Stack spacing={4} alignItems="center" textAlign="center">
            <Chip
              label="🚀 The Secret to Viral Ads"
              sx={{
                background: 'rgba(168, 85, 247, 0.2)',
                border: '1px solid rgba(168, 85, 247, 0.4)',
                color: '#c084fc',
                fontSize: '0.9rem',
                px: 2,
              }}
            />
            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: '2.5rem', md: '4rem', lg: '5rem' },
                fontWeight: 800,
                lineHeight: 1.1,
                maxWidth: '900px',
              }}
            >
              Turn Any Product Into a{' '}
              <Box
                component="span"
                sx={{
                  background: 'linear-gradient(135deg, #a855f7 0%, #06b6d4 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Viral Cartoon Ad
              </Box>{' '}
              in Minutes
            </Typography>
            <Typography
              variant="h5"
              color="text.secondary"
              sx={{ maxWidth: '600px', lineHeight: 1.6 }}
            >
              Small businesses are getting 4.2x ROAS with cartoon-style ads. No design skills
              needed—just describe your product and watch the magic happen.
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <Button
                component={Link}
                href="/create"
                variant="contained"
                size="large"
                sx={{ px: 4, py: 1.5, fontSize: '1.1rem' }}
              >
                Create Your First Ad — Free
              </Button>
              <Button
                component={Link}
                href="/dashboard"
                variant="outlined"
                size="large"
                sx={{
                  px: 4,
                  py: 1.5,
                  fontSize: '1.1rem',
                  borderColor: 'rgba(168, 85, 247, 0.5)',
                  color: '#a855f7',
                  '&:hover': {
                    borderColor: '#a855f7',
                    background: 'rgba(168, 85, 247, 0.1)',
                  },
                }}
              >
                View Examples
              </Button>
            </Stack>
          </Stack>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 10 }}>
        <Typography
          variant="h2"
          textAlign="center"
          sx={{ mb: 6, fontSize: { xs: '1.8rem', md: '2.5rem' } }}
        >
          How It Works
        </Typography>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
            gap: 4,
          }}
        >
          {[
            { step: '1', title: 'Describe Your Product', desc: 'Tell us what you sell in plain language. Restaurant? Salon? Retail shop? We handle the rest.' },
            { step: '2', title: 'AI Generates Your Ad', desc: 'Our AI creates a cartoon-style ad matching the format that\'s trending on social media.' },
            { step: '3', title: 'Publish Everywhere', desc: 'One-click publish to TikTok, Instagram, and YouTube from your dashboard.' },
          ].map((item) => (
            <Card key={item.step} sx={{ p: 3 }}>
              <Typography
                variant="h3"
                sx={{
                  background: 'linear-gradient(135deg, #a855f7 0%, #06b6d4 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  mb: 2,
                }}
              >
                {item.step}
              </Typography>
              <Typography variant="h5" sx={{ mb: 1 }}>
                {item.title}
              </Typography>
              <Typography color="text.secondary">
                {item.desc}
              </Typography>
            </Card>
          ))}
        </Box>
      </Container>

      <Box sx={{ background: 'rgba(26, 26, 46, 0.5)', py: 10 }}>
        <Container maxWidth="lg">
          <Typography variant="h2" textAlign="center" sx={{ mb: 6 }}>
            Built for Local Businesses
          </Typography>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' },
              gap: 3,
            }}
          >
            {features.map((feature) => (
              <Card key={feature.title} sx={{ p: 3, textAlign: 'center' }}>
                <Typography sx={{ fontSize: '3rem', mb: 2 }}>
                  {feature.icon}
                </Typography>
                <Typography variant="h6" sx={{ mb: 1 }}>
                  {feature.title}
                </Typography>
                <Typography color="text.secondary" sx={{ fontSize: '0.9rem' }}>
                  {feature.description}
                </Typography>
              </Card>
            ))}
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 10, textAlign: 'center' }}>
        <Typography variant="h3" sx={{ mb: 3 }}>
          Ready to Go Viral?
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 4, maxWidth: '500px', mx: 'auto' }}>
          Join hundreds of small businesses already using CartoonForge to create scroll-stopping ads.
        </Typography>
        <Button
          component={Link}
          href="/create"
          variant="contained"
          size="large"
          sx={{ px: 6, py: 2, fontSize: '1.2rem' }}
        >
          Start Creating Now
        </Button>
      </Container>
    </Box>
  );
}
