import { useCallback, useEffect, useState } from 'react';
import { Alert, Button, Chip, IconButton, Paper, Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { api, formatDate } from '../../api';

const VIEWS = {
  guestbook: {
    title: 'Ziyaretçi defteri',
    name: (r) => r.name,
    columns: [['Ad', (r) => r.name], ['Mesaj', (r) => r.message]],
  },
  villagers: {
    title: 'Köylülerimiz',
    name: (r) => r.fullName,
    columns: [['Ad soyad', (r) => r.fullName], ['Şehir', (r) => r.city], ['Sülale', (r) => r.family], ['Meslek', (r) => r.occupation]],
  },
};

export default function AdminApprovals({ kind }) {
  const view = VIEWS[kind];
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');

  const load = useCallback(() => api.adminList(kind).then(setItems).catch((e) => setError(e.message)), [kind]);
  useEffect(() => { load(); }, [load]);

  const run = async (action) => {
    try { await action(); setError(''); load(); } catch (e) { setError(e.message); }
  };
  const remove = (r) => {
    if (window.confirm(`"${view.name(r)}" kaydı silinsin mi?`)) run(() => api.adminDelete(kind, r.id));
  };

  return (
    <>
      <Typography variant="h4" gutterBottom>{view.title}</Typography>
      <Typography color="text.secondary" sx={{ mb: 2 }}>Onaylamadığınız kayıtlar sitede görünmez.</Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>{error}</Alert>}
      <Paper variant="outlined" sx={{ overflowX: 'auto' }}>
        <Table>
          <TableHead>
            <TableRow>
              {view.columns.map(([label]) => <TableCell key={label}>{label}</TableCell>)}
              <TableCell>Tarih</TableCell><TableCell>Durum</TableCell><TableCell align="right">İşlemler</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {items.length === 0 && <TableRow><TableCell colSpan={view.columns.length + 3}>Henüz kayıt yok.</TableCell></TableRow>}
            {items.map((r) => (
              <TableRow key={r.id} hover>
                {view.columns.map(([label, get]) => (
                  <TableCell key={label} sx={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{get(r) || '–'}</TableCell>
                ))}
                <TableCell>{formatDate(r.createdAt)}</TableCell>
                <TableCell><Chip size="small" label={r.approved ? 'Yayında' : 'Onay bekliyor'} color={r.approved ? 'primary' : 'secondary'} /></TableCell>
                <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                  {!r.approved && <Button size="small" variant="contained" onClick={() => run(() => api.adminApprove(kind, r.id))}>Onayla</Button>}
                  <IconButton aria-label="Sil" onClick={() => remove(r)}><DeleteIcon /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </>
  );
}
