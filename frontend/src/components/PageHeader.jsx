import { Box, Container, Typography } from '@mui/material';
import usePageMeta from '../usePageMeta';
import KilimBand from './KilimBand';

/** metaDescription: arama sonuçlarında görünen açıklama. noindex: sayfa aramalarda çıkmaz. */
export default function PageHeader({ title, description, maxWidth = 'lg', metaDescription, noindex }) {
  usePageMeta({ title, description: metaDescription, noindex });
  return (
    <Box sx={{ bgcolor: 'primary.main', color: 'primary.contrastText', mb: 5 }}>
      <Container maxWidth={maxWidth} sx={{ py: { xs: 4, md: 6 } }}>
        <Typography variant="h1" sx={{ fontSize: { xs: '2.4rem', md: '3.4rem' } }}>{title}</Typography>
        {description && <Typography sx={{ mt: 1, fontSize: '1.15rem', maxWidth: '60ch', opacity: 0.88 }}>{description}</Typography>}
      </Container>
      <KilimBand />
    </Box>
  );
}
