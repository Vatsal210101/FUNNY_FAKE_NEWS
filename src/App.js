import React, {useState, useMemo, useEffect} from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import {
  Container,
  AppBar,
  Toolbar,
  Typography,
  Grid,
  Paper,
  FormGroup,
  FormControlLabel,
  Checkbox,
  Button,
  Box,
  TextField,
  IconButton,
  Divider
} from '@mui/material';
import NewspaperIcon from '@mui/icons-material/Newspaper';
import NewsCard from './components/NewsCard';

// Translated lists from the original Python script
const SUBJECT_CATEGORIES = {
  People: [
    'Shahrukh Khan',
    'Virat Kohli',
    'Nirmala Sitharaman',
    'Prime Minister Modi',
    'Auto Rickshaw Driver from Delhi',
  ],
  Animals: [
    'A Mumbai cat',
    'A group of monkeys',
    'A stray dog',
  ],
  Events: [
    'During an IPL match',
    'At the Red Fort',
    'At India Gate',
    'At the Ganga ghat',
  ],
  Funny: [
    'A plot of samosas',
    'An enthusiastic street vendor',
  ],
};

const ACTIONS = [
  'launches',
  'announces',
  'visits',
  'performs',
  'celebrates',
  'orders',
  'declares',
  'criticizes',
  'apologizes',
  'donates',
  'surprises',
  'reveals',
  'signs',
  'proposes',
  'hosts',
  'attends',
  'wins',
  'loses',
  'is arrested',
  'files a lawsuit',
  'invests in',
  'endorses',
  'speaks about',
  'tweets about',
  'breaks a record',
];

const PLACES = [
  'at the Red Fort',
  'in a Mumbai local train',
  'inside parliament',
  'at the Ganga ghat',
  'during an IPL match',
  'near India Gate',
];

function randChoice(list) {
  return list[Math.floor(Math.random() * list.length)];
}

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2'
    }
  }
});

export default function App() {
  const categoryNames = Object.keys(SUBJECT_CATEGORIES);
  const [selected, setSelected] = useState(() => {
    try {
      const raw = localStorage.getItem('fake:selected');
      if (raw) return new Set(JSON.parse(raw));
    } catch (e) {}
    return new Set(categoryNames);
  });
  const [headline, setHeadline] = useState(() => {
    return localStorage.getItem('fake:lastHeadline') || '';
  });
  const [customSubject, setCustomSubject] = useState('');

  const selectedSubjects = useMemo(() => {
    const arr = [];
    for (const name of selected) {
      arr.push(...SUBJECT_CATEGORIES[name]);
    }
    return arr;
  }, [selected]);

  useEffect(() => {
    try { localStorage.setItem('fake:selected', JSON.stringify(Array.from(selected))); } catch (e) {}
  }, [selected]);

  useEffect(() => {
    try { localStorage.setItem('fake:lastHeadline', headline); } catch (e) {}
  }, [headline]);

  function toggleCategory(name) {
    setSelected(prev => {
      const copy = new Set(prev);
      if (copy.has(name)) copy.delete(name);
      else copy.add(name);
      return copy;
    });
  }

  function generate() {
    if (selectedSubjects.length === 0) {
      setHeadline('Please select at least one category.');
      return;
    }
    const subject = randChoice(selectedSubjects);
    const action = randChoice(ACTIONS);
    const place = randChoice(PLACES);
    setHeadline(`BREAKING NEWS: ${subject} ${action} ${place}`);
  }

  function addCustom() {
    const s = (customSubject || '').trim();
    if (!s) return;
    SUBJECT_CATEGORIES.Funny.unshift(s);
    setCustomSubject('');
    // ensure Funny selected
    setSelected(prev => new Set(prev).add('Funny'));
  }

  function selectAll() {
    setSelected(new Set(categoryNames));
  }

  function selectNone() {
    setSelected(new Set());
  }

  return (
    <ThemeProvider theme={theme}>
      <AppBar position="static" sx={{
        background: 'linear-gradient(90deg,#2196f3 0%,#21cbf3 100%)'
      }}>
        <Toolbar>
          <NewsPaperIconWrapper />
          <Typography variant="h6" sx={{ ml: 1 }}>FAKE News — Headline Generator</Typography>
        </Toolbar>
      </AppBar>

      <Container sx={{ mt: 4 }}>
        <Grid container spacing={3} alignItems="flex-start">
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 2, borderRadius: 2, boxShadow: 3 }}>
              <Typography variant="h6" gutterBottom>Categories</Typography>
              <FormGroup>
                {categoryNames.map(name => (
                  <FormControlLabel
                    key={name}
                    control={
                      <Checkbox
                        checked={selected.has(name)}
                        onChange={() => toggleCategory(name)}
                      />
                    }
                    label={`${name} (${SUBJECT_CATEGORIES[name].length})`}
                  />
                ))}
              </FormGroup>
              <Box sx={{ mt: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                <Button size="small" variant="outlined" onClick={selectAll}>All</Button>
                <Button size="small" variant="outlined" onClick={selectNone}>None</Button>
                <Button size="small" variant="contained" onClick={generate}>Generate</Button>
              </Box>

              <Divider sx={{ my: 2 }} />
              <Typography variant="subtitle2" gutterBottom>Add a custom subject</Typography>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <TextField fullWidth size="small" value={customSubject} onChange={e => setCustomSubject(e.target.value)} placeholder="e.g. A dancing elephant" />
                <Button variant="contained" onClick={addCustom}>Add</Button>
              </Box>
            </Paper>
          </Grid>

          <Grid item xs={12} md={8}>
            <NewsCard headline={headline} onRegenerate={generate} />
          </Grid>
        </Grid>
      </Container>
    </ThemeProvider>
  );
}

function NewsPaperIconWrapper() {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center' }}>
      <NewspaperIcon sx={{ fontSize: 28 }} />
    </Box>
  );
}
