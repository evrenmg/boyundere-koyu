import { useState } from 'react';
import { Box, ButtonBase, Dialog, IconButton, Typography } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { imageUrl } from '../api';

/** featured: ilk fotoğrafı iki kat büyük gösterir. */
export default function PhotoGrid({ images, renderOverlay, featured = false }) {
  const [open, setOpen] = useState(null);
  return (
    <>
      <Box sx={{ display: 'grid', gap: 1.5, gridAutoFlow: 'dense', gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' } }}>
        {images.map((img, i) => (
          <Box key={img.id}
            sx={{ position: 'relative', aspectRatio: '4 / 3', overflow: 'hidden', borderRadius: 1, bgcolor: 'divider',
              ...(featured && i === 0 && { gridColumn: 'span 2', gridRow: 'span 2', aspectRatio: { xs: '4 / 3', md: images.length > 2 ? 'auto' : '4 / 3' } }),
              '& img': { transition: 'transform .4s' },
              '@media (prefers-reduced-motion: no-preference)': { '&:hover img': { transform: 'scale(1.05)' } } }}>
            <ButtonBase onClick={() => setOpen(img)} aria-label={`${img.title || 'Köy fotoğrafı'} – büyüt`}
              sx={{ position: 'absolute', inset: 0, cursor: 'zoom-in', '&.Mui-focusVisible': { outline: '4px solid', outlineColor: 'secondary.main', outlineOffset: -4 } }}>
              <Box component="img" src={imageUrl(img)} alt={img.title || 'Köy fotoğrafı'} loading="lazy"
                sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            </ButtonBase>
            {img.title && (
              <Typography variant="body2"
                sx={{ position: 'absolute', left: 0, right: 0, bottom: 0, px: 1.5, pt: 4, pb: 1, color: '#fff', lineHeight: 1.3, pointerEvents: 'none',
                  background: 'linear-gradient(transparent, rgba(10,24,34,.82) 45%)', fontSize: { xs: '.75rem', md: '.85rem' } }}>
                {img.title}
              </Typography>
            )}
            {renderOverlay?.(img)}
          </Box>
        ))}
      </Box>
      <Dialog open={!!open} onClose={() => setOpen(null)} maxWidth="lg" slotProps={{ paper: { sx: { bgcolor: 'primary.dark', color: '#fff' } } }}>
        {open && (
          <>
            <IconButton aria-label="Kapat" onClick={() => setOpen(null)}
              sx={{ position: 'absolute', top: 8, right: 8, color: '#fff', bgcolor: 'rgba(10,24,34,.6)', '&:hover': { bgcolor: 'rgba(10,24,34,.85)' } }}>
              <CloseIcon />
            </IconButton>
            <Box component="img" src={imageUrl(open)} alt={open.title || 'Köy fotoğrafı'} sx={{ display: 'block', maxWidth: '100%', maxHeight: '80vh', mx: 'auto' }} />
            {open.title && <Typography sx={{ p: 2 }}>{open.title}</Typography>}
          </>
        )}
      </Dialog>
    </>
  );
}
