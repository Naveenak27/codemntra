import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { Container } from '@mui/material';
import { AppDispatch } from './store';
import { loadImages } from './store/slices/imagesSlice';
import Header from './components/Header/Header';
import FilterBar from './components/Filters/FilterBar';
import ImageTable from './components/Table/ImageTable';
import CustomPagination from './components/Pagination/CustomPagination';
import './App.css';

const App: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(loadImages());
  }, [dispatch]);

  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      <Header />
      <FilterBar />
      <ImageTable />
      <CustomPagination />
    </Container>
  );
};

export default App;