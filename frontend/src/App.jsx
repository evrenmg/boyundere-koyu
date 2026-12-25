import { Navigate, Route, Routes } from 'react-router-dom';
import SiteLayout from './components/SiteLayout';
import Home from './pages/Home';
import Announcements from './pages/Announcements';
import AnnouncementDetail from './pages/AnnouncementDetail';
import Gallery from './pages/Gallery';
import Location from './pages/Location';
import Guestbook from './pages/Guestbook';
import Villagers from './pages/Villagers';
import Login from './pages/Login';
import AdminLayout from './pages/admin/AdminLayout';
import AdminAnnouncements from './pages/admin/AdminAnnouncements';
import AdminGallery from './pages/admin/AdminGallery';
import AdminApprovals from './pages/admin/AdminApprovals';

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/duyurular" element={<Announcements />} />
        <Route path="/duyurular/:id" element={<AnnouncementDetail />} />
        <Route path="/galeri" element={<Gallery />} />
        <Route path="/konum" element={<Location />} />
        <Route path="/koylulerimiz" element={<Villagers />} />
        <Route path="/ziyaretci-defteri" element={<Guestbook />} />
      </Route>
      <Route path="/yonetim/giris" element={<Login />} />
      <Route path="/yonetim" element={<AdminLayout />}>
        <Route index element={<Navigate to="duyurular" replace />} />
        <Route path="duyurular" element={<AdminAnnouncements />} />
        <Route path="galeri" element={<AdminGallery />} />
        <Route path="koylulerimiz" element={<AdminApprovals key="villagers" kind="villagers" />} />
        <Route path="ziyaretci-defteri" element={<AdminApprovals key="guestbook" kind="guestbook" />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
