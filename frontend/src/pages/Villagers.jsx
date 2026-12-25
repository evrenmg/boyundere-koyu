import { useEffect, useState } from 'react';
import { Alert, Box, Button, Checkbox, Container, FormControlLabel, Paper, TextField, Typography } from '@mui/material';
import PageHeader from '../components/PageHeader';
import { api } from '../api';

const empty = { fullName: '', city: '', family: '', occupation: '', consent: false };

export default function Villagers() {
  const [items, setItems] = useState(null);
  const [form, setForm] = useState(empty);
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => { api.villagers().then(setItems).catch(() => setItems([])); }, []);

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    setBusy(true); setResult(null);
    try {
      await api.addVillager(form);
      setForm(empty);
      setResult({ severity: 'success', text: 'Teşekkürler! Kaydınız onaylandıktan sonra listede görünecek.' });
    } catch (err) {
      setResult({ severity: 'error', text: err.message });
    } finally { setBusy(false); }
  };

  return (
    <>
      <PageHeader noindex title="Köylülerimiz" description="Kendi isteğiyle kaydolan hemşehrilerimiz." maxWidth="lg" />
      <Container maxWidth="lg">
      {items?.length === 0 && <Typography color="text.secondary">Henüz kayıt yok. Aşağıdaki formla ilk siz kaydolun.</Typography>}
      <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' } }}>
        {items?.map((v) => (
          <Paper key={v.id} variant="outlined" sx={{ p: 2, overflowWrap: 'anywhere' }}>
            <Typography variant="h6">{v.fullName}</Typography>
            <Typography variant="body2">Yaşadığı şehir: {v.city}</Typography>
            {v.family && <Typography variant="body2">Sülalesi: {v.family}</Typography>}
            {v.occupation && <Typography variant="body2">Mesleği: {v.occupation}</Typography>}
          </Paper>
        ))}
      </Box>

      <Typography variant="h4" sx={{ mt: 6, mb: 2 }}>Siz de kaydolun</Typography>
      <Paper variant="outlined" component="form" onSubmit={submit} sx={{ p: 3, maxWidth: 700, display: 'grid', gap: 2 }}>
        <Typography variant="body2" color="text.secondary">Lütfen yalnızca kendi adınıza kayıt yapın.</Typography>
        <TextField label="Ad soyad" name="fullName" value={form.fullName} onChange={set('fullName')} inputProps={{ maxLength: 100 }} required />
        <TextField label="Yaşadığınız şehir" name="city" value={form.city} onChange={set('city')} inputProps={{ maxLength: 100 }} required />
        <TextField label="Sülaleniz (isteğe bağlı)" name="family" value={form.family} onChange={set('family')} inputProps={{ maxLength: 100 }} />
        <TextField label="Mesleğiniz (isteğe bağlı)" name="occupation" value={form.occupation} onChange={set('occupation')} inputProps={{ maxLength: 100 }} />
        <FormControlLabel sx={{ alignItems: 'flex-start' }}
          control={<Checkbox name="consent" checked={form.consent} onChange={(e) => setForm({ ...form, consent: e.target.checked })} sx={{ pt: 0 }} />}
          label="18 yaşından büyüğüm. Bu formda yazdığım bilgilerin köy sitesinde saklanmasına ve herkese açık yayınlanmasına açık rıza veriyorum. Kaydımın silinmesini istediğim zaman site yönetiminden isteyebilirim." />
        {result && <Alert severity={result.severity}>{result.text}</Alert>}
        <Box><Button type="submit" variant="contained" disabled={busy || !form.consent || !form.fullName.trim() || !form.city.trim()}>Kaydol</Button></Box>
      </Paper>
      </Container>
    </>
  );
}
