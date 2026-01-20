import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Pagination } from '@mui/material';
import { RootState } from '../../store';
import { setPage } from '../../store/slices/imagesSlice';

const CustomPagination: React.FC = () => {
  const dispatch = useDispatch();
  const { currentPage, totalPages } = useSelector((state: RootState) => state.images);

  const handlePageChange = (_: React.ChangeEvent<unknown>, value: number) => {
    dispatch(setPage(value));
  };

  return (
    <Box display="flex" justifyContent="center">
      <Pagination 
        count={totalPages} 
        page={currentPage} 
        onChange={handlePageChange}
        color="primary"
        sx={{
          '& .MuiPaginationItem-root': {
            color: '#5B21B6',
            '&.Mui-selected': {
              bgcolor: '#5B21B6',
              color: 'white',
              '&:hover': {
                bgcolor: '#4C1D95'
              }
            }
          }
        }}
      />
    </Box>
  );
};

export default CustomPagination;