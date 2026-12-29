'use client';

import { Card, CardContent, CardMedia, Typography, Box, Chip, Stack, Container } from '@mui/material';

interface AdPreviewProps {
  imageUrl: string;
  productDescription: string;
  style: string;
}

export default function AdPreview({ imageUrl, productDescription, style }: AdPreviewProps) {
  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Your Generated Ad
      </Typography>
      <Card
        sx={{
          overflow: 'hidden',
          '&:hover': {
            boxShadow: '0 0 30px rgba(168, 85, 247, 0.4)',
          },
          transition: 'box-shadow 0.3s ease',
        }}
      >
        <Box sx={{ position: 'relative' }}>
          <CardMedia
            component="img"
            image={imageUrl}
            alt="Generated ad"
            sx={{
              width: '100%',
              maxHeight: '500px',
              objectFit: 'cover',
            }}
          />
          <Box
            sx={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              background: 'linear-gradient(transparent, rgba(0,0,0,0.8))',
              p: 2,
            }}
          >
            <Typography variant="body2" sx={{ color: 'white' }}>
              {productDescription}
            </Typography>
          </Box>
        </Box>
        <CardContent>
          <Stack direction="row" spacing={1}>
            <Chip
              label={style}
              size="small"
              sx={{
                background: 'rgba(168, 85, 247, 0.2)',
                color: '#c084fc',
              }}
            />
            <Chip
              label="Ready to use"
              size="small"
              sx={{
                background: 'rgba(16, 185, 129, 0.2)',
                color: '#10b981',
              }}
            />
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}
