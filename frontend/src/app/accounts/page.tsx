'use client';

import { useQuery, useMutation, gql } from '@apollo/client';
import {
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  Stack,
  Chip,
  CircularProgress,
  Alert,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import { useState } from 'react';

const GET_ACCOUNTS = gql`
  query GetAccounts($userId: String) {
    accounts(userId: $userId) {
      _id
      userId
      platform
      accessToken
      refreshToken
      expiresAt
      createdAt
    }
  }
`;

const CREATE_ACCOUNT = gql`
  mutation CreateAccount($input: CreateAccountInput!) {
    createAccount(input: $input) {
      _id
      platform
      createdAt
    }
  }
`;

const DELETE_ACCOUNT = gql`
  mutation DeleteAccount($id: ID!) {
    deleteAccount(id: $id)
  }
`;

const platformIcons: Record<string, string> = {
  tiktok: '📱',
  instagram: '📸',
  youtube: '▶️',
};

export default function AccountsPage() {
  const userId = 'demo-user';
  const { loading, error, data, refetch } = useQuery(GET_ACCOUNTS, {
    variables: { userId },
  });
  const [deleteAccount] = useMutation(DELETE_ACCOUNT);
  const [createAccount] = useMutation(CREATE_ACCOUNT);
  const [open, setOpen] = useState(false);
  const [newPlatform, setNewPlatform] = useState('tiktok');
  const [accessToken, setAccessToken] = useState('');

  const handleDelete = async (id: string) => {
    await deleteAccount({ variables: { id } });
    refetch();
  };

  const handleCreate = async () => {
    await createAccount({
      variables: {
        input: {
          userId,
          platform: newPlatform,
          accessToken,
        },
      },
    });
    setOpen(false);
    setAccessToken('');
    refetch();
  };

  if (loading) {
    return (
      <Container sx={{ py: 4, textAlign: 'center' }}>
        <CircularProgress />
      </Container>
    );
  }

  if (error) {
    return (
      <Container sx={{ py: 4 }}>
        <Alert severity="error">Failed to load accounts. Is the backend running?</Alert>
      </Container>
    );
  }

  const { accounts } = data;

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 4 }}>
        <Typography variant="h3">
          Connected Accounts
        </Typography>
        <Button variant="contained" onClick={() => setOpen(true)}>
          Connect New Account
        </Button>
      </Stack>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }, gap: 3 }}>
        {accounts.map((account: any) => (
          <Card key={account._id}>
            <CardContent>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <Typography sx={{ fontSize: '2.5rem' }}>
                  {platformIcons[account.platform] || '🔗'}
                </Typography>
                <Box sx={{ flexGrow: 1 }}>
                  <Typography variant="h5" sx={{ textTransform: 'capitalize' }}>
                    {account.platform}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Connected {new Date(account.createdAt).toLocaleDateString()}
                  </Typography>
                </Box>
              </Stack>

              {account.expiresAt && (
                <Chip
                  label={`Expires ${new Date(account.expiresAt).toLocaleDateString()}`}
                  size="small"
                  sx={{ mb: 2 }}
                />
              )}

              <Button
                size="small"
                variant="outlined"
                color="error"
                onClick={() => handleDelete(account._id)}
              >
                Disconnect
              </Button>
            </CardContent>
          </Card>
        ))}

        {accounts.length === 0 && (
          <Card sx={{ gridColumn: '1 / -1', p: 6, textAlign: 'center' }}>
            <Typography variant="h5" color="text.secondary" sx={{ mb: 2 }}>
              No accounts connected
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 3 }}>
              Connect your social media accounts to publish ads directly to TikTok, Instagram, or YouTube.
            </Typography>
            <Button variant="contained" onClick={() => setOpen(true)}>
              Connect Your First Account
            </Button>
          </Card>
        )}
      </Box>

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Connect Social Account</DialogTitle>
        <DialogContent>
          <Stack spacing={3} sx={{ mt: 1 }}>
            <FormControl fullWidth>
              <InputLabel>Platform</InputLabel>
              <Select
                value={newPlatform}
                label="Platform"
                onChange={(e) => setNewPlatform(e.target.value)}
              >
                <MenuItem value="tiktok">📱 TikTok</MenuItem>
                <MenuItem value="instagram">📸 Instagram</MenuItem>
                <MenuItem value="youtube">▶️ YouTube</MenuItem>
              </Select>
            </FormControl>
            <TextField
              label="Access Token"
              value={accessToken}
              onChange={(e) => setAccessToken(e.target.value)}
              fullWidth
              helperText="Paste your OAuth access token from the platform"
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleCreate} disabled={!accessToken}>
            Connect
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}
