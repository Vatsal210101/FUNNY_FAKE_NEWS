import React, {useState} from 'react';
import { Card, CardContent, Typography, CardActions, Button, Paper, IconButton, Tooltip, Snackbar } from '@mui/material';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import RefreshIcon from '@mui/icons-material/Refresh';

export default function NewsCard({ headline, onRegenerate }) {
  const [open, setOpen] = useState(false);

  function copy() {
    try {
      navigator.clipboard.writeText(headline || '');
      setOpen(true);
    } catch (e) {
      // fallback
      const el = document.createElement('textarea');
      el.value = headline || '';
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setOpen(true);
    }
  }

  return (
    <Paper sx={{ p: 2, borderRadius: 2, boxShadow: 3 }}>
      <Card>
        <CardContent>
          <Typography variant="subtitle2" color="text.secondary">Generated Headline</Typography>
          <Typography variant="h5" sx={{ mt: 1, minHeight: 64, whiteSpace: 'pre-line' }}>
            {headline || 'Click Generate to create a headline.'}
          </Typography>
        </CardContent>
        <CardActions sx={{ justifyContent: 'space-between' }}>
          <div>
            <Tooltip title="Copy headline">
              <IconButton size="small" onClick={copy} aria-label="copy">
                <ContentCopyIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="Regenerate">
              <IconButton size="small" onClick={onRegenerate} color="primary" aria-label="regenerate">
                <RefreshIcon />
              </IconButton>
            </Tooltip>
          </div>
          <Button size="small" variant="contained" onClick={onRegenerate}>New Headline</Button>
        </CardActions>
      </Card>
      <Snackbar open={open} autoHideDuration={1600} onClose={() => setOpen(false)} message="Headline copied" />
    </Paper>
  );
}
