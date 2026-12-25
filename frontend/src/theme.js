import { createTheme } from '@mui/material/styles';

// Renkler köyün çevresinden: dağ mavisi, buğday sarısı, Ahlat taşı kırmızısı, kar beyazı.
const heading = { fontFamily: 'Alegreya, Georgia, serif', fontWeight: 800, lineHeight: 1.12 };

export default createTheme({
  palette: {
    primary: { main: '#1B4058', dark: '#112B3D', light: '#3D6A86' },
    secondary: { main: '#E3AE3F', dark: '#C08C22', contrastText: '#1D2A32' },
    error: { main: '#A63D2B' },
    success: { main: '#4C7040' },
    background: { default: '#F3F6F7', paper: '#FFFFFF' },
    text: { primary: '#1D2A32', secondary: '#54656F' },
    divider: '#D6DFE3',
  },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: '"Source Sans 3", system-ui, sans-serif',
    fontSize: 15,
    h1: heading,
    h2: heading,
    h3: heading,
    h4: heading,
    h5: { ...heading, fontWeight: 700, lineHeight: 1.3 },
    h6: { ...heading, fontWeight: 700, lineHeight: 1.3 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { sizeLarge: { paddingInline: 26, paddingBlock: 10, fontSize: '1.05rem' } },
    },
    MuiPaper: { defaultProps: { elevation: 0 } },
    MuiTextField: { defaultProps: { fullWidth: true } },
    MuiTableCell: {
      styleOverrides: {
        head: ({ theme }) => ({ fontWeight: 600, color: theme.palette.text.secondary, backgroundColor: theme.palette.background.default }),
      },
    },
  },
});
