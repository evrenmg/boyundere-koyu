import { useEffect, useState } from 'react';
import { Container, Stack, Typography } from '@mui/material';
import PageHeader from '../components/PageHeader';
import { api } from '../api';
import AnnouncementCard from '../components/AnnouncementCard';

export default function Announcements() {
  const [items, setItems] = useState(null);
  useEffect(() => { api.announcements().then(setItems).catch(() => setItems([])); }, []);

  return (
    <>
      <PageHeader metaDescription="Malazgirt Boyundere Köyü'nden haberler ve güncel duyurular." title="Duyurular" description="Köyümüzden haberler ve duyurular." maxWidth="md" />
      <Container maxWidth="md">
      <Stack spacing={2}>
        {items && items.length === 0 && <Typography color="text.secondary">Henüz duyuru yok.</Typography>}
        {items?.map((n) => <AnnouncementCard key={n.id} item={n} />)}
      </Stack>
      </Container>
    </>
  );
}
