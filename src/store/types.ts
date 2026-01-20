import { ImageData, FilterState } from '../types';

export interface ImagesState {
  images: ImageData[];
  filteredImages: ImageData[];
  selectedIds: string[];
  filters: FilterState;
  currentPage: number;
    pageSize: number;     
  totalPages: number;
  loading: boolean;
  error: string | null;
}