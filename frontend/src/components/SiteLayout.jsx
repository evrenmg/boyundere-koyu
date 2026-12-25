import { useState } from 'react';
import { Link as RouterLink, NavLink, Outlet } from 'react-router-dom';
import { AppBar, Box, Button, Container, Drawer, IconButton, Link, List, ListItemButton, ListItemText, Toolbar, Typography } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { VILLAGE } from '../config';
import KilimBand from './KilimBand';

const links = [
  { to: '/', label: 'Ana sayfa', end: true },
  { to: '/duyurular', label: 'Duyurular' },
  { to: '/galeri', label: 'Galeri' },
  { to: '/konum', label: 'Konum' },
  { to: '/koylulerimiz', label: 'Köylülerimiz' },
  { to: '/ziyaretci-defteri', label: 'Ziyaretçi defteri' },
];

export default function SiteLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <AppBar position="sticky" elevation={0} sx={{ bgcolor: 'primary.dark' }}>
        <Container maxWidth="lg" disableGutters>
          <Toolbar sx={{ gap: 0.5 }}>
            <Typography variant="h5" component={RouterLink} to="/" sx={{ flexGrow: 1, color: 'inherit', textDecoration: 'none' }}>
              {VILLAGE.name}
            </Typography>
            <Box component="nav" aria-label="Ana menü" sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5 }}>
              {links.map((l) => (
                <Button key={l.to} component={NavLink} to={l.to} end={l.end} color="inherit"
                  sx={{ px: 1.5, '&.active': { bgcolor: 'secondary.main', color: 'secondary.contrastText' } }}>
                  {l.label}
                </Button>
              ))}
            </Box>
            <IconButton color="inherit" aria-label="Menüyü aç" onClick={() => setMenuOpen(true)} sx={{ display: { md: 'none' } }}>
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer anchor="right" open={menuOpen} onClose={closeMenu}>
        <List component="nav" aria-label="Mobil menü" sx={{ width: 260, pt: 2 }}>
          {links.map((l) => (
            <ListItemButton key={l.to} component={NavLink} to={l.to} end={l.end} onClick={closeMenu}
              sx={{ '&.active': { bgcolor: 'secondary.main', color: 'secondary.contrastText' } }}>
              <ListItemText primary={l.label} />
            </ListItemButton>
          ))}
        </List>
      </Drawer>

      <Box component="main" sx={{ flexGrow: 1 }}>
        <Outlet />
      </Box>

      <Box component="footer" sx={{ mt: 10, bgcolor: 'primary.dark', color: '#C6D3DB' }}>
        <KilimBand />
        <Container maxWidth="lg" sx={{ py: 5, display: 'grid', gap: 4, gridTemplateColumns: { xs: '1fr', md: '2fr 3fr' } }}>
          <Box>
            <Typography variant="h5" color="#fff" gutterBottom>{VILLAGE.name}</Typography>
            <Typography>{VILLAGE.address}</Typography>
            {VILLAGE.phone && <Typography>Telefon: {VILLAGE.phone}</Typography>}
            {VILLAGE.email && <Typography>E-posta: {VILLAGE.email}</Typography>}
          </Box>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', columnGap: 3, rowGap: 1, alignContent: 'flex-start', justifyContent: { md: 'flex-end' } }}>
            {links.map((l) => <Link key={l.to} component={RouterLink} to={l.to} color="inherit" underline="hover">{l.label}</Link>)}
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
