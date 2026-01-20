import React from 'react';
import { Box, Typography, Button, IconButton } from '@mui/material';
import {
  Settings as SettingsIcon,
  FileUpload as UploadIcon,
  FileDownload as DownloadIcon,
  Save as SaveIcon,
  AutoAwesome as GenerateIcon
} from '@mui/icons-material';

const Header: React.FC = () => {
  return (
    <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
      <Typography variant="h5" fontWeight="600" sx={{ color: '#5B21B6' }}>
        AI Powered Alternate Text
      </Typography>
      <Box display="flex" gap={1}>
        <Button
          variant="outlined"
          startIcon={<GenerateIcon />}
          sx={{ 
            borderColor: '#5B21B6', 
            color: '#5B21B6',
            textTransform: 'none',
            fontWeight: 500,
            '&:hover': { 
              borderColor: '#5B21B6', 
              bgcolor: '#F3F4F6' 
            }
          }}
        >
          Generate Alt-text
        </Button>
        <IconButton sx={{ border: '1px solid #E5E7EB' }}>
          <SettingsIcon />
        </IconButton>
        <IconButton sx={{ border: '1px solid #E5E7EB' }}>
          <UploadIcon />
        </IconButton>
        <IconButton sx={{ border: '1px solid #E5E7EB' }}>
          <DownloadIcon />
        </IconButton>
        <IconButton sx={{ border: '1px solid #E5E7EB' }}>
          <SaveIcon />
        </IconButton>
      </Box>
    </Box>
  );
};

export default Header;