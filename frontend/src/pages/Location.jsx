import { Container } from '@mui/material';
import PageHeader from '../components/PageHeader';
import VillageMap from '../components/VillageMap';

export default function Location() {
  return (
    <>
      <PageHeader metaDescription="Boyundere Köyü nerede, nasıl gidilir? Malazgirt ilçe merkezine 12 km uzaklıktaki köyün haritası ve yol tarifi." title="Konum" description="Malazgirt ilçe merkezine 12 km, Muş il merkezine 147 km uzaklıktayız." maxWidth="lg" />
      <Container maxWidth="lg">
      <VillageMap />
      </Container>
    </>
  );
}