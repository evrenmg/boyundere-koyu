import { useEffect, useState } from 'react';
import { Alert, Box, Button, Container, Paper, Stack, TextField, Typography } from '@mui/material';
import PageHeader from '../components/PageHeader';
import { api, formatDate } from '../api';

const empty = { name: '', message: '' };

export default function Guestbook() {
  const [items, setItems] = useState(null);
  const [form, setForm] = useState(empty);
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => { api.guestbook().then(setItems).catch(() => setItems([])); }, []);

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    setBusy(true); setResult(null);
    try {
      await api.addGuestbook(form);
      setForm(empty);
      setResult({ severity: 'success', text: 'Teşekkürler! Mesajınız onaylandıktan sonra burada görünecek.' });
    } catch (err) {
      setResult({ severity: 'error', text: err.message });
    } finally { setBusy(false); }
  };

  return (
    <>
      <PageHeader noindex title="Ziyaretçi defteri" description="Anılarınızı, selamlarınızı ve iyi dileklerinizi yazın." maxWidth="md" />
      <Container maxWidth="md">
      <Paper variant="outlined" component="form" onSubmit={submit} sx={{ p: 3, mb: 4, display: 'grid', gap: 2 }}>
        <Typography variant="body2" color="text.secondary">Yazdığınız ad ve mesaj, onaylandıktan sonra sitede herkese açık yayınlanır.</Typography>
        <TextField label="Adınız" name="name" value={form.name} onChange={set('name')} inputProps={{ maxLength: 100 }} required />
        <TextField label="Mesajınız" name="message" value={form.message} onChange={set('message')} inputProps={{ maxLength: 1000 }} multiline minRows={3} required />
        {result && <Alert severity={result.severity}>{result.text}</Alert>}
        <Box><Button type="submit" variant="contained" disabled={busy || !form.name.trim() || !form.message.trim()}>Gönder</Button></Box>
      </Paper>
      <Stack spacing={2}>
        {items?.length === 0 && <Typography color="text.secondary">Henüz mesaj yok. İlk yazan siz olun.</Typography>}
        {items?.map((g) => (
          <Paper key={g.id} variant="outlined" sx={{ p: 2 }}>
            <Typography variant="h6">{g.name}</Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>{formatDate(g.createdAt)}</Typography>
            <Typography sx={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{g.message}</Typography>
          </Paper>
        ))}
      </Stack>
      </Container>
    </>
  );
}
