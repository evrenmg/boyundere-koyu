import { useCallback, useEffect, useState } from 'react';
import {
  Alert, Box, Button, Chip, Dialog, DialogActions, DialogContent, DialogTitle, FormControlLabel,
  IconButton, Paper, Switch, Table, TableBody, TableCell, TableHead, TableRow, TextField, Typography,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { api, formatDate } from '../../api';

const empty = { title: '', content: '', pinned: false };

export default function AdminAnnouncements() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(null);
  const [error, setError] = useState('');

  const load = useCallback(() => api.announcements().then(setItems).catch((e) => setError(e.message)), []);
  useEffect(() => { load(); }, [load]);

  const save = async () => {
    try {
      await api.saveAnnouncement(form);
      setForm(null); setError('');
      load();
    } catch (e) { setError(e.message); }
  };

  const remove = async (a) => {
    if (!window.confirm(`"${a.title}" duyurusu silinsin mi?`)) return;
    try { await api.deleteAnnouncement(a.id); load(); } catch (e) { setError(e.message); }
  };

  return (
    <>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
        <Typography variant="h4">Duyurular</Typography>
        <Button variant="contained" onClick={() => setForm(empty)}>Duyuru ekle</Button>
      </Box>
      {error && <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>{error}</Alert>}
      <Paper variant="outlined" sx={{ overflowX: 'auto' }}>
        <Table>
          <TableHead>
            <TableRow><TableCell>Başlık</TableCell><TableCell>Tarih</TableCell><TableCell /><TableCell align="right">İşlemler</TableCell></TableRow>
          </TableHead>
          <TableBody>
            {items.length === 0 && (
              <TableRow><TableCell colSpan={4}>Henüz duyuru yok. "Duyuru ekle" ile ilkini oluşturun.</TableCell></TableRow>
            )}
            {items.map((a) => (
              <TableRow key={a.id} hover>
                <TableCell>{a.title}</TableCell>
                <TableCell>{formatDate(a.createdAt)}</TableCell>
                <TableCell>{a.pinned && <Chip size="small" label="Sabit" color="secondary" />}</TableCell>
                <TableCell align="right">
                  <IconButton aria-label="Düzenle" onClick={() => setForm(a)}><EditIcon /></IconButton>
                  <IconButton aria-label="Sil" onClick={() => remove(a)}><DeleteIcon /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>

      <Dialog open={!!form} onClose={() => setForm(null)} fullWidth maxWidth="sm">
        <DialogTitle>{form?.id ? 'Duyuruyu düzenle' : 'Yeni duyuru'}</DialogTitle>
        <DialogContent sx={{ display: 'grid', gap: 2, pt: '8px !important' }}>
          <TextField label="Başlık" value={form?.title ?? ''} onChange={(e) => setForm({ ...form, title: e.target.value })} inputProps={{ maxLength: 200 }} required />
          <TextField label="Metin" value={form?.content ?? ''} onChange={(e) => setForm({ ...form, content: e.target.value })} multiline minRows={6} required />
          <FormControlLabel control={<Switch checked={!!form?.pinned} onChange={(e) => setForm({ ...form, pinned: e.target.checked })} />} label="Listenin en üstünde sabit tut" />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setForm(null)}>Vazgeç</Button>
          <Button variant="contained" onClick={save} disabled={!form?.title?.trim() || !form?.content?.trim()}>Kaydet</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
