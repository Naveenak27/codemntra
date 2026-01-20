import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { ImagesState } from '../types';
import { ImageData, FilterState } from '../../types';
import { fetchImages, updateAltText } from '../../services/api';

const initialState: ImagesState = {
  images: [],
  filteredImages: [],
  selectedIds: [],
  filters: {
    imageStatus: 'Show All Images',
    imageType: 'All Types',
    complexity: 'All Complexities'
  },
  currentPage: 1,
  totalPages: 4,
    pageSize: 4,  
  loading: false,
  error: null
};

export const loadImages = createAsyncThunk(
  'images/loadImages',
  async () => {
    const response = await fetchImages();
    return response.data;
  }
);

export const saveAltText = createAsyncThunk(
  'images/saveAltText',
  async ({ imageId, field, text }: { imageId: string; field: 'short' | 'long'; text: string }) => {
    await updateAltText(imageId, field, text);
    return { imageId, field, text };
  }
);

const imagesSlice = createSlice({
  name: 'images',
  initialState,
  reducers: {
  setFilters: (state, action: PayloadAction<Partial<FilterState>>) => {
  state.filters = { ...state.filters, ...action.payload };
  state.filteredImages = filterImages(state.images, state.filters);
  state.totalPages = Math.max(
    1,
    Math.ceil(state.filteredImages.length / state.pageSize)
  );
  state.currentPage = 1; // optional: reset to first page on filter change
},

    toggleSelectAll: (state) => {
      if (state.selectedIds.length === state.filteredImages.length) {
        state.selectedIds = [];
      } else {
        state.selectedIds = state.filteredImages.map(img => img.id);
      }
    },
    toggleSelect: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      if (state.selectedIds.includes(id)) {
        state.selectedIds = state.selectedIds.filter(selectedId => selectedId !== id);
      } else {
        state.selectedIds.push(id);
      }
    },
    setPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload;
    },
    updateImageAltText: (state, action: PayloadAction<{ imageId: string; field: 'short' | 'long'; text: string }>) => {
      const { imageId, field, text } = action.payload;
      const image = state.images.find(img => img.id === imageId);
      if (image) {
        image.altText[field].text = text;
        image.altText[field].generatedAt = new Date().toISOString();
      }
      state.filteredImages = filterImages(state.images, state.filters);
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadImages.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
    .addCase(loadImages.fulfilled, (state, action) => {
  state.loading = false;
  state.images = action.payload.images;
  state.filteredImages = filterImages(action.payload.images, state.filters);
  state.totalPages = Math.max(
    1,
    Math.ceil(state.filteredImages.length / state.pageSize)
  );
})

      .addCase(loadImages.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to load images';
      })
      .addCase(saveAltText.fulfilled, (state, action) => {
        const { imageId, field, text } = action.payload;
        const image = state.images.find(img => img.id === imageId);
        if (image) {
          image.altText[field].text = text;
        }
      });
  }
});

function filterImages(images: ImageData[], filters: FilterState): ImageData[] {
  return images.filter(img => {
    const statusMatch = filters.imageStatus === 'Show All Images' || 
                       filters.imageStatus === img.status;
    const typeMatch = filters.imageType === 'All Types' || 
                     filters.imageType === img.metrics.imageType;
    const complexityMatch = filters.complexity === 'All Complexities' || 
                           filters.complexity === img.metrics.complexity;
    return statusMatch && typeMatch && complexityMatch;
  });
}

export const { setFilters, toggleSelectAll, toggleSelect, setPage, updateImageAltText } = imagesSlice.actions;
export default imagesSlice.reducer;