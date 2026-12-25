import { useEffect, useState } from 'react';
import { Link as RouterLink, useParams } from 'react-router-dom';
import { Alert, Button, Container, Typography } from '@mui/material';
import { api, formatDate } from '../api';
import usePageMeta from '../usePageMeta';

export default function AnnouncementDetail() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [error, setError] = useState(false);

  usePageMeta({ title: item?.title.trim() || 'Duyuru', description: item?.content.replace(/\s+/g, ' ').trim().slice(0, 155), noindex: error });
  useEffect(() => { api.announcement(id).then(setItem).catch(() => setError(true)); }, [id]);

  return (
    <Container maxWidth="md" sx={{ mt: 5 }}>
      <Button component={RouterLink} to="/duyurular" sx={{ mb: 2 }}>← Tüm duyurular</Button>
      {error && <Alert severity="error">Duyuru bulunamadı.</Alert>}
      {item && (
        <>
          <Typography variant="body2" color="text.secondary">{formatDate(item.createdAt)}</Typography>
          <Typography variant="h1" sx={{ fontSize: { xs: '2.2rem', md: '3rem' }, mb: 2, overflowWrap: 'anywhere' }}>{item.title}</Typography>
          <Typography sx={{ whiteSpace: 'pre-wrap', fontSize: '1.1rem', lineHeight: 1.7, maxWidth: '70ch' }}>
            {item.content}
          </Typography>
        </>
      )}
    </Container>
  );
}
