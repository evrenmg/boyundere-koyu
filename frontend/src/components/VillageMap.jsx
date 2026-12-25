import { Box, Button, Stack, Typography } from '@mui/material';
import { VILLAGE } from '../config';

const { lat, lng } = VILLAGE.location;
const bbox = [lng - 0.06, lat - 0.035, lng + 0.06, lat + 0.035].map((n) => n.toFixed(5)).join(',');
const embedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(bbox)}&layer=mapnik&marker=${lat}%2C${lng}`;
const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${lat}%2C${lng}`;
const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${lat}%2C${lng}`;

export default function VillageMap() {
  return (
    <>
      <Typography gutterBottom>{VILLAGE.address}</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>Koordinatlar: {lat}, {lng}</Typography>
      <Box component="iframe" title={`${VILLAGE.name} haritası`} src={embedUrl} loading="lazy"
        sx={{ width: '100%', height: { xs: 300, md: 420 }, border: 1, borderColor: 'divider', borderRadius: 1, display: 'block' }} />
      <Stack direction="row" spacing={2} useFlexGap sx={{ mt: 2, flexWrap: 'wrap' }}>
        <Button variant="contained" href={directionsUrl} target="_blank" rel="noopener noreferrer">Yol tarifi al</Button>
        <Button variant="outlined" href={mapsUrl} target="_blank" rel="noopener noreferrer">Google Haritalar'da aç</Button>
      </Stack>
    </>
  );
}