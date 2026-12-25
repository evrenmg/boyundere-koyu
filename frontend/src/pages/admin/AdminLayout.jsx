import { Navigate, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { AppBar, Box, Button, Container, Toolbar, Typography } from '@mui/material';
import { clearToken, getToken } from '../../api';
import usePageMeta from '../../usePageMeta';

export default function AdminLayout() {
  usePageMeta({ title: 'Yönetim paneli', noindex: true });
  const nav = useNavigate();
  if (!getToken()) return <Navigate to="/yonetim/giris" replace />;

  const logout = () => { clearToken(); nav('/yonetim/giris'); };
  const tab = { '&.active': { boxShadow: 'inset 0 -3px 0 currentColor', borderRadius: 0, color: 'secondary.main' } };

  return (
    <Box sx={{ minHeight: '100vh' }}>
      <AppBar position="static" elevation={0} sx={{ bgcolor: 'primary.dark' }}>
        <Toolbar sx={{ gap: 1, flexWrap: 'wrap' }}>
          <Typography variant="h6" sx={{ mr: 3 }}>Yönetim paneli</Typography>
          <Button color="inherit" component={NavLink} to="/yonetim/duyurular" sx={tab}>Duyurular</Button>
          <Button color="inherit" component={NavLink} to="/yonetim/galeri" sx={tab}>Galeri</Button>
          <Button color="inherit" component={NavLink} to="/yonetim/koylulerimiz" sx={tab}>Köylülerimiz</Button>
          <Button color="inherit" component={NavLink} to="/yonetim/ziyaretci-defteri" sx={tab}>Ziyaretçi defteri</Button>
          <Box sx={{ flexGrow: 1 }} />
          <Button color="inherit" component={NavLink} to="/">Siteyi gör</Button>
          <Button color="inherit" onClick={logout}>Çıkış yap</Button>
        </Toolbar>
      </AppBar>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Outlet />
      </Container>
    </Box>
  );
}
