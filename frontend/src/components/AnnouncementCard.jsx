import { Link as RouterLink } from 'react-router-dom';
import { Box, Card, CardActionArea, Chip, Typography } from '@mui/material';
import PushPinIcon from '@mui/icons-material/PushPin';

export default function AnnouncementCard({ item }) {
  const date = new Date(item.createdAt);
  return (
    <Card variant="outlined" sx={{ transition: 'border-color .2s, box-shadow .2s', '&:hover': { borderColor: 'primary.light', boxShadow: '0 6px 20px rgba(17,43,61,.10)' } }}>
      <CardActionArea component={RouterLink} to={`/duyurular/${item.id}`} sx={{ display: 'flex', alignItems: 'stretch' }}>
        <Box component="time" dateTime={item.createdAt}
          sx={{ flex: '0 0 92px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', py: 2, textAlign: 'center',
            bgcolor: item.pinned ? 'secondary.main' : 'primary.main', color: item.pinned ? 'secondary.contrastText' : 'primary.contrastText' }}>
          <Typography component="span" variant="h4">{date.getDate()}</Typography>
          <Typography component="span" variant="body2">{date.toLocaleDateString('tr-TR', { month: 'long' })}</Typography>
          <Typography component="span" variant="caption">{date.getFullYear()}</Typography>
        </Box>
        <Box sx={{ p: 2.5, minWidth: 0, flexGrow: 1 }}>
          <Typography variant="h6" component="h3" sx={{ overflowWrap: 'anywhere' }}>{item.title}</Typography>
          <Typography color="text.secondary"
            sx={{ mt: 0.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', overflowWrap: 'anywhere' }}>
            {item.content}
          </Typography>
          {item.pinned && <Chip size="small" icon={<PushPinIcon />} label="Sabit duyuru" sx={{ mt: 1.5 }} />}
        </Box>
      </CardActionArea>
    </Card>
  );
}
