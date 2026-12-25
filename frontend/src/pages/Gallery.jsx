import { useEffect, useState } from 'react';
import { Container, Typography } from '@mui/material';
import PageHeader from '../components/PageHeader';
import { api } from '../api';
import PhotoGrid from '../components/PhotoGrid';

export default function Gallery() {
  const [images, setImages] = useState(null);
  useEffect(() => { api.gallery().then(setImages).catch(() => setImages([])); }, []);

  return (
    <>
      <PageHeader metaDescription="Muş Malazgirt Boyundere Köyü'nden ve çevresinden fotoğraflar." title="Galeri" description="Köyümüzden ve Malazgirt çevresinden fotoğraflar." maxWidth="lg" />
      <Container maxWidth="lg">
      {images && images.length === 0 && <Typography color="text.secondary">Henüz fotoğraf eklenmedi.</Typography>}
      {images && <PhotoGrid images={images} featured />}
      </Container>
    </>
  );
}
