import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Checkbox,
  Paper,
  CircularProgress,
  Box,
  Typography
} from '@mui/material';
import { RootState } from '../../store';
import { toggleSelectAll } from '../../store/slices/imagesSlice';
import ImageRow from './ImageRow';

const ImageTable: React.FC = () => {
  const dispatch = useDispatch();
  const { filteredImages, selectedIds, loading, currentPage, pageSize } = 
    useSelector((state: RootState) => state.images);

  const handleSelectAll = () => {
    dispatch(toggleSelectAll());
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  if (filteredImages.length === 0) {
    return (
      <Paper sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h6" color="text.secondary">
          No images found matching the current filters
        </Typography>
      </Paper>
    );
  }

  // Calculate which images to show on current page
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const pagedImages = filteredImages.slice(startIndex, endIndex);

  // Check if all visible (paged) images are selected
  const allPagedSelected = pagedImages.length > 0 && 
    selectedIds.length === pagedImages.length && 
    pagedImages.every(img => selectedIds.includes(img.id));
  
  // Check if some visible images are selected
  const somePagedSelected = selectedIds.some(id => 
    pagedImages.some(img => img.id === id)
  );

  return (
    <TableContainer component={Paper} sx={{ mb: 3 }}>
      <Table>
        <TableHead>
          <TableRow sx={{ bgcolor: '#F9FAFB' }}>
            <TableCell padding="checkbox">
              <Checkbox
                checked={allPagedSelected}
                indeterminate={somePagedSelected && !allPagedSelected}
                onChange={handleSelectAll}
              />
            </TableCell>
            <TableCell sx={{ fontWeight: 600, color: '#5B21B6' }}>Images</TableCell>
            <TableCell sx={{ fontWeight: 600, color: '#5B21B6' }}>Metrics</TableCell>
            <TableCell sx={{ fontWeight: 600, color: '#5B21B6' }}>Short Alt-Text</TableCell>
            <TableCell sx={{ fontWeight: 600, color: '#5B21B6' }}>Long Alt-Text</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {pagedImages.map((image) => (
            <ImageRow key={image.id} image={image} />
          ))}
        </TableBody>
      </Table>
      
      {/* Show page info */}
      {pagedImages.length === 0 && filteredImages.length > 0 && (
        <Box sx={{ p: 2, textAlign: 'center', color: 'text.secondary' }}>
          <Typography variant="body2">
            Page {currentPage} has no items
          </Typography>
        </Box>
      )}
    </TableContainer>
  );
};

export default ImageTable;
