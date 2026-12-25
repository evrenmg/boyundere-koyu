import { useCallback, useEffect, useRef, useState } from 'react';
import { Alert, Box, Button, IconButton, Paper, TextField, Typography } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import UploadIcon from '@mui/icons-material/Upload';
import { api } from '../../api';
import PhotoGrid from '../../components/PhotoGrid';

export default function AdminGallery() {
  const [images, setImages] = useState([]);
  const [title, setTitle] = useState('');
  const [file, setFile] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const input = useRef();

  const load = useCallback(() => api.gallery().then(setImages).catch((e) => setError(e.message)), []);
  useEffect(() => { load(); }, [load]);

  const upload = async () => {
    setBusy(true);
    try {
      await api.uploadImage(file, title);
      setFile(null); setTitle(''); setError('');
      if (input.current) input.current.value = '';
      load();
    } catch (e) { setError(e.message); } finally { setBusy(false); }
  };

  const remove = async (img) => {
    if (!window.confirm('Fotoğraf silinsin mi?')) return;
    try { await api.deleteImage(img.id); load(); } catch (e) { setError(e.message); }
  };

  return (
    <>
      <Typography variant="h4" gutterBottom>Galeri</Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>{error}</Alert>}
      <Paper variant="outlined" sx={{ p: 2, mb: 3, display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
        <Button component="label" variant="outlined" startIcon={<UploadIcon />}>
          {file ? file.name : 'Fotoğraf seç'}
          <input ref={input} hidden type="file" accept="image/jpeg,image/png,image/webp,image/gif"
            onChange={(e) => setFile(e.target.files[0] || null)} />
        </Button>
        <TextField size="small" label="Açıklama (isteğe bağlı)" value={title} onChange={(e) => setTitle(e.target.value)} sx={{ width: { xs: 1, sm: 320 } }} />
        <Button variant="contained" onClick={upload} disabled={!file || busy}>Yükle</Button>
      </Paper>

      {images.length === 0
        ? <Typography color="text.secondary">Henüz fotoğraf yok. Yukarıdan ilkini yükleyin.</Typography>
        : <PhotoGrid images={images} renderOverlay={(img) => (
            <Box sx={{ position: 'absolute', top: 6, right: 6 }}>
              <IconButton aria-label="Sil" size="small" onClick={() => remove(img)} sx={{ bgcolor: 'rgba(255,255,255,.9)', '&:hover': { bgcolor: '#fff' } }}>
                <DeleteIcon fontSize="small" />
              </IconButton>
            </Box>
          )} />}
    </>
  );
}
