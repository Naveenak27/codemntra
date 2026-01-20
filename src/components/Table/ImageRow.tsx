import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { TableRow, TableCell, Checkbox, Box, Typography, Chip } from '@mui/material';
import { ImageData } from '../../types';
import { RootState } from '../../store';
import { toggleSelect, updateImageAltText } from '../../store/slices/imagesSlice';
import { getComplexityColor } from '../../utils/helpers';
import EditableCell from './EditableCell';

interface ImageRowProps {
  image: ImageData;
}

const ImageRow: React.FC<ImageRowProps> = ({ image }) => {
  const dispatch = useDispatch();
  const { selectedIds } = useSelector((state: RootState) => state.images);

  const handleSelect = () => {
    dispatch(toggleSelect(image.id));
  };

  const handleSaveShort = (text: string) => {
    dispatch(updateImageAltText({ imageId: image.id, field: 'short', text }));
  };

  const handleSaveLong = (text: string) => {
    dispatch(updateImageAltText({ imageId: image.id, field: 'long', text }));
  };

  return (
    <TableRow hover>
      <TableCell padding="checkbox">
        <Checkbox
          checked={selectedIds.includes(image.id)}
          onChange={handleSelect}
        />
      </TableCell>
      <TableCell>
        <img
          src={image.thumbnailUrl}
          alt="Thumbnail"
          style={{ width: 80, height: 60, objectFit: 'cover', borderRadius: 4 }}
          loading="lazy"
        />
      </TableCell>
      <TableCell>
        <Box>
          <Typography variant="body2" mb={0.5}>
            Complexity:{' '}
            <Chip 
              label={image.metrics.complexity} 
              size="small" 
              color={getComplexityColor(image.metrics.complexity)}
            />
          </Typography>
          <Typography variant="body2" mb={0.5}>
            Confidence: <strong>{image.metrics.confidence}%</strong>
          </Typography>
          <Typography variant="body2">
            Image Type: <strong>{image.metrics.imageType}</strong>
          </Typography>
        </Box>
      </TableCell>
      <TableCell sx={{ maxWidth: 300 }}>
        <EditableCell
          text={image.altText.short.text}
          generatedAt={image.altText.short.generatedAt}
          onSave={handleSaveShort}
        />
      </TableCell>
      <TableCell sx={{ maxWidth: 300 }}>
        <EditableCell
          text={image.altText.long.text}
          generatedAt={image.altText.long.generatedAt}
          onSave={handleSaveLong}
        />
      </TableCell>
    </TableRow>
  );
};

export default ImageRow;