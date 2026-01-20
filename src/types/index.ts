export interface AltTextData {
  text: string;
  generatedAt: string;
}

export interface ImageMetrics {
  complexity: 'Simple' | 'Medium' | 'Complex';
  confidence: number;
  imageType: 'Illustration' | 'Diagram' | 'Photo' | 'Chart';
}

export interface ImageData {
  id: string;
  thumbnailUrl: string;
  metrics: ImageMetrics;
  altText: {
    short: AltTextData;
    long: AltTextData;
  };
  status: 'Blank' | 'Generated' | 'Reviewed' | 'Completed';
}

export interface PaginationData {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalItems: number;
}

export interface FilterOptions {
  imageStatus: string[];
  imageTypes: string[];
  complexities: string[];
}

export interface ApiResponse {
  data: {
    images: ImageData[];
    pagination: PaginationData;
    filters: FilterOptions;
  };
  meta: {
    timestamp: string;
    version: string;
  };
}

export interface FilterState {
  imageStatus: string;
  imageType: string;
  complexity: string;
}