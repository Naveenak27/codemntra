import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Typography, FormControl, Select, MenuItem, SelectChangeEvent } from '@mui/material';
import { RootState } from '../../store';
import { setFilters } from '../../store/slices/imagesSlice';

const FilterBar: React.FC = () => {
  const dispatch = useDispatch();
  const { filters, images } = useSelector((state: RootState) => state.images);

  const getStatusCount = (status: string): number => {
    if (status === 'Show All Images') return images.length;
    return images.filter(img => img.status === status).length;
  };

  const getTypeCount = (type: string): number => {
    if (type === 'All Types') return images.length;
    return images.filter(img => img.metrics.imageType === type).length;
  };

  const getComplexityCount = (complexity: string): number => {
    if (complexity === 'All Complexities') return images.length;
    return images.filter(img => img.metrics.complexity === complexity).length;
  };

  const handleFilterChange = (filterType: 'imageStatus' | 'imageType' | 'complexity') => 
    (event: SelectChangeEvent) => {
      dispatch(setFilters({ [filterType]: event.target.value }));
    };

  return (
    <Box display="flex" gap={2} mb={3} alignItems="center">
      <Typography variant="body2" fontWeight="600" sx={{ color: '#5B21B6' }}>
        FILTERS:
      </Typography>
      
      <Box display="flex" alignItems="center" gap={1}>
        <Typography variant="body2" color="text.secondary">Image Status:</Typography>
        <FormControl size="small" sx={{ minWidth: 200 }}>
          <Select
            value={filters.imageStatus}
            onChange={handleFilterChange('imageStatus')}
          >
            <MenuItem value="Show All Images">Show All Images ({images.length})</MenuItem>
            <MenuItem value="Blank">Blank ({getStatusCount('Blank')})</MenuItem>
            <MenuItem value="Generated">Generated ({getStatusCount('Generated')})</MenuItem>
            <MenuItem value="Reviewed">Reviewed ({getStatusCount('Reviewed')})</MenuItem>
            <MenuItem value="Completed">Completed ({getStatusCount('Completed')})</MenuItem>
          </Select>
        </FormControl>
      </Box>

      <Box display="flex" alignItems="center" gap={1}>
        <Typography variant="body2" color="text.secondary">Image Type:</Typography>
        <FormControl size="small" sx={{ minWidth: 180 }}>
          <Select
            value={filters.imageType}
            onChange={handleFilterChange('imageType')}
          >
            <MenuItem value="All Types">All Types ({images.length})</MenuItem>
            <MenuItem value="Illustration">Illustration ({getTypeCount('Illustration')})</MenuItem>
            <MenuItem value="Diagram">Diagram ({getTypeCount('Diagram')})</MenuItem>
            <MenuItem value="Photo">Photo ({getTypeCount('Photo')})</MenuItem>
            <MenuItem value="Chart">Chart ({getTypeCount('Chart')})</MenuItem>
          </Select>
        </FormControl>
      </Box>

      <Box display="flex" alignItems="center" gap={1}>
        <Typography variant="body2" color="text.secondary">Complexity:</Typography>
        <FormControl size="small" sx={{ minWidth: 200 }}>
          <Select
            value={filters.complexity}
            onChange={handleFilterChange('complexity')}
          >
            <MenuItem value="All Complexities">All Complexities ({images.length})</MenuItem>
            <MenuItem value="Simple">Simple ({getComplexityCount('Simple')})</MenuItem>
            <MenuItem value="Medium">Medium ({getComplexityCount('Medium')})</MenuItem>
            <MenuItem value="Complex">Complex ({getComplexityCount('Complex')})</MenuItem>
          </Select>
        </FormControl>
      </Box>
    </Box>
  );
};

export default FilterBar;