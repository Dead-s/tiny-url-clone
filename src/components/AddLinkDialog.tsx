import { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Alert,
  CircularProgress,
  Box,
} from '@mui/material';
import { api } from '../services/api';
import type { CreateLinkRequest } from '../types';

interface AddLinkDialogProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function AddLinkDialog({ open, onClose, onSuccess }: AddLinkDialogProps) {
  const [targetUrl, setTargetUrl] = useState('');
  const [customCode, setCustomCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [urlError, setUrlError] = useState<string | null>(null);
  const [codeError, setCodeError] = useState<string | null>(null);

  const validateUrl = (url: string): boolean => {
    if (!url) {
      setUrlError('URL is required');
      return false;
    }
    try {
      const urlObj = new URL(url);
      if (!urlObj.protocol.startsWith('http')) {
        setUrlError('URL must start with http:// or https://');
        return false;
      }
      setUrlError(null);
      return true;
    } catch {
      setUrlError('Please enter a valid URL');
      return false;
    }
  };

  const validateCode = (code: string): boolean => {
    if (!code) {
      setCodeError(null);
      return true;
    }
    if (!/^[A-Za-z0-9]{6,8}$/.test(code)) {
      setCodeError('Code must be 6-8 alphanumeric characters');
      return false;
    }
    setCodeError(null);
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const isUrlValid = validateUrl(targetUrl);
    const isCodeValid = validateCode(customCode);

    if (!isUrlValid || !isCodeValid) {
      return;
    }

    setLoading(true);

    try {
      const data: CreateLinkRequest = {
        target_url: targetUrl,
      };

      if (customCode.trim()) {
        data.code = customCode.trim();
      }

      await api.createLink(data);
      setTargetUrl('');
      setCustomCode('');
      setError(null);
      onSuccess();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create link');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    if (!loading) {
      setTargetUrl('');
      setCustomCode('');
      setError(null);
      setUrlError(null);
      setCodeError(null);
      onClose();
    }
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <form onSubmit={handleSubmit}>
        <DialogTitle>Create Short Link</DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
            {error && <Alert severity="error">{error}</Alert>}
            <TextField
              label="Target URL"
              placeholder="https://example.com/very/long/url"
              value={targetUrl}
              onChange={(e) => {
                setTargetUrl(e.target.value);
                if (urlError) validateUrl(e.target.value);
              }}
              onBlur={() => validateUrl(targetUrl)}
              error={!!urlError}
              helperText={urlError || 'Enter the long URL you want to shorten'}
              required
              fullWidth
              disabled={loading}
            />
            <TextField
              label="Custom Code (Optional)"
              placeholder="mylink"
              value={customCode}
              onChange={(e) => {
                setCustomCode(e.target.value);
                if (codeError) validateCode(e.target.value);
              }}
              onBlur={() => validateCode(customCode)}
              error={!!codeError}
              helperText={
                codeError ||
                'Leave empty for random code, or enter 6-8 alphanumeric characters'
              }
              fullWidth
              disabled={loading}
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={handleClose} disabled={loading}>
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={loading || !!urlError || !!codeError}
            startIcon={loading && <CircularProgress size={20} />}
          >
            {loading ? 'Creating...' : 'Create Link'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
