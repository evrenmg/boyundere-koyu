import { useId } from 'react';
import { Box } from '@mui/material';
import { useTheme } from '@mui/material/styles';

/** Kilim motifli süs şeridi. */
export default function KilimBand({ height = 20 }) {
  const id = useId();
  const { palette } = useTheme();
  return (
    <Box component="svg" aria-hidden width="100%" height={height} sx={{ display: 'block' }}>
      <defs>
        <pattern id={id} width="40" height="20" patternUnits="userSpaceOnUse">
          <rect width="40" height="20" fill={palette.error.main} />
          <path d="M0 0h16v4h-4v4H8v4H4v4H0zM40 0H24v4h4v4h4v4h4v4h4z" fill={palette.primary.dark} />
          <path d="M18 4h4v4h4v4h-4v4h-4v-4h-4V8h4z" fill={palette.secondary.main} />
          <path d="M0 18h40v2H0z" fill={palette.secondary.main} />
        </pattern>
      </defs>
      <rect width="100%" height="20" fill={`url(#${id})`} />
    </Box>
  );
}
