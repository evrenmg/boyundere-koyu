import { useEffect, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Button, Container, Link, Paper, Stack, Typography } from '@mui/material';
import { api } from '../api';
import { VILLAGE } from '../config';
import usePageMeta from '../usePageMeta';
import AnnouncementCard from '../components/AnnouncementCard';
import KilimBand from '../components/KilimBand';
import PhotoGrid from '../components/PhotoGrid';
import VillageMap from '../components/VillageMap';

function Hero() {
  return (
    <Box sx={{ color: '#fff' }}>
      <Box sx={{ position: 'relative', minHeight: { xs: 520, md: 640 }, display: 'flex', bgcolor: 'primary.main',
        backgroundImage: 'linear-gradient(rgba(17,43,61,.62), rgba(17,43,61,.12) 60%, rgba(17,43,61,.35)), url(/kapak.jpg)',
        backgroundSize: 'cover', backgroundPosition: 'center 60%' }}>
        <Container maxWidth="lg" sx={{ pt: { xs: 7, md: 10 }, pb: 6 }}>
          <Typography variant="h1" sx={{ fontSize: { xs: '3.2rem', md: '6rem' }, textShadow: '0 2px 24px rgba(17,43,61,.45)' }}>
            {VILLAGE.name}
          </Typography>
          <Typography sx={{ mt: 2, maxWidth: 560, fontSize: { xs: '1.15rem', md: '1.4rem' }, lineHeight: 1.45, textShadow: '0 1px 12px rgba(17,43,61,.6)' }}>
            {VILLAGE.tagline}
          </Typography>
          <Stack direction="row" spacing={2} useFlexGap sx={{ mt: 4, flexWrap: 'wrap' }}>
            <Button component={RouterLink} to="/galeri" variant="contained" color="secondary" size="large">Fotoğraflara bak</Button>
            <Button component={RouterLink} to="/konum" variant="contained" size="large"
              sx={{ bgcolor: '#fff', color: 'primary.dark', '&:hover': { bgcolor: 'background.default' } }}>Köye nasıl gidilir?</Button>
          </Stack>
        </Container>
        {/* CC BY 4.0 lisansı gereği bu satır kaldırılmamalıdır. */}
        <Typography variant="caption" sx={{ position: 'absolute', right: 0, bottom: 0, px: 1.5, py: 0.5, bgcolor: 'rgba(17,43,61,.72)' }}>
          Malazgirt ilçesinden manzara. Foto:{' '}
          <Link href="https://commons.wikimedia.org/wiki/File:Milazgir.jpg" color="inherit">Goştxwir</Link>,{' '}
          <Link href="https://creativecommons.org/licenses/by/4.0/deed.tr" color="inherit">CC BY 4.0</Link> (kırpıldı)
        </Typography>
      </Box>
      <KilimBand />
    </Box>
  );
}

function SectionTitle({ children, to, linkLabel }) {
  return (
    <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline', gap: 1, mb: 2.5 }}>
      <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '2.5rem' } }}>{children}</Typography>
      {to && <Button component={RouterLink} to={to}>{linkLabel}</Button>}
    </Box>
  );
}

function Invite({ title, text, to, action, sx, color }) {
  return (
    <Paper sx={{ p: 3, ...sx }}>
      <Typography variant="h5" component="h3">{title}</Typography>
      <Typography sx={{ mt: 0.5, mb: 2 }}>{text}</Typography>
      <Button component={RouterLink} to={to} variant="contained" color={color}>{action}</Button>
    </Paper>
  );
}

export default function Home() {
  usePageMeta();
  const [news, setNews] = useState([]);
  const [images, setImages] = useState([]);

  useEffect(() => {
    api.announcements().then((d) => setNews(d.slice(0, 3))).catch(() => {});
    api.gallery().then((d) => setImages(d.slice(0, 5))).catch(() => {});
  }, []);

  return (
    <>
      <Hero />
      <Container maxWidth="lg" sx={{ mt: { xs: 5, md: 8 } }}>
        <Box sx={{ display: 'grid', gap: { xs: 5, md: 6 }, gridTemplateColumns: { xs: '1fr', md: '3fr 2fr' } }}>
          <Box sx={{ minWidth: 0 }}>
            <SectionTitle to="/duyurular" linkLabel="Tüm duyurular">Son duyurular</SectionTitle>
            <Stack spacing={2}>
              {news.length === 0 && <Typography color="text.secondary">Henüz duyuru yok.</Typography>}
              {news.map((n) => <AnnouncementCard key={n.id} item={n} />)}
            </Stack>
          </Box>
          <Stack spacing={2}>
            <Invite title="Boyundereli misiniz?" text="Nerede yaşarsanız yaşayın, köylülerimiz listesinde yerinizi alın."
              to="/koylulerimiz" action="Listeye kaydol" color="secondary" sx={{ bgcolor: 'primary.main', color: 'primary.contrastText' }} />
            <Invite title="Bir selam bırakın" text="Köyle ilgili bir anınızı veya mesajınızı deftere yazın."
              to="/ziyaretci-defteri" action="Deftere yaz" sx={{ border: 1, borderColor: 'divider' }} />
          </Stack>
        </Box>

        <Box sx={{ mt: { xs: 7, md: 10 } }}>
          <SectionTitle to="/galeri" linkLabel="Tüm fotoğraflar">Köyümüzden kareler</SectionTitle>
          {images.length === 0
            ? <Typography color="text.secondary">Henüz fotoğraf eklenmedi.</Typography>
            : <PhotoGrid images={images} featured />}
        </Box>

        <Box sx={{ mt: { xs: 7, md: 10 } }}>
          <SectionTitle>Köyümüz nerede?</SectionTitle>
          <VillageMap />
        </Box>
      </Container>
    </>
  );
}
