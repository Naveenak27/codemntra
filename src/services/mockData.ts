import { ApiResponse } from '../types';

export const mockApiResponse: ApiResponse = {
  data: {
    images: [
      // Page 1 (existing + new)
      {
        id: 'img_001',
        thumbnailUrl: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=200',
        metrics: {
          complexity: 'Complex',
          confidence: 94,
          imageType: 'Illustration'
        },
        altText: {
          short: {
            text: 'A table outlines abbreviations, symbols, payment, monuments, and landscape planning details...',
            generatedAt: '2025-12-27T14:20:00Z'
          },
          long: {
            text: 'The table provides a detailed breakdown of abbreviations, standard symbols, payment, monuments, miscellaneous items, and landscape planning details...',
            generatedAt: '2025-12-27T14:20:00Z'
          }
        },
        status: 'Generated'
      },
      {
        id: 'img_002',
        thumbnailUrl: 'https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=200',
        metrics: {
          complexity: 'Medium',
          confidence: 88,
          imageType: 'Diagram'
        },
        altText: {
          short: {
            text: 'Sidewalk reinforcement grid details...',
            generatedAt: '2025-12-27T14:25:00Z'
          },
          long: {
            text: 'A detailed engineering drawing of a sidewalk section illustrating reinforcement grid details...',
            generatedAt: '2025-12-27T14:25:00Z'
          }
        },
        status: 'Generated'
      },
      {
        id: 'img_003',
        thumbnailUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200',
        metrics: {
          complexity: 'Complex',
          confidence: 92,
          imageType: 'Photo'
        },
        altText: {
          short: {
            text: 'Manual review required for this plan.',
            generatedAt: '2025-12-27T14:30:00Z'
          },
          long: {
            text: 'Detailed view of the sidewalk section 4-B.',
            generatedAt: '2025-12-27T14:30:00Z'
          }
        },
        status: 'Reviewed'
      },
      {
        id: 'img_004',
        thumbnailUrl: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=200',
        metrics: {
          complexity: 'Simple',
          confidence: 78,
          imageType: 'Chart'
        },
        altText: {
          short: {
            text: '',
            generatedAt: ''
          },
          long: {
            text: '',
            generatedAt: ''
          }
        },
        status: 'Blank'
      },
      {
        id: 'img_005',
        thumbnailUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=200',
        metrics: {
          complexity: 'Medium',
          confidence: 91,
          imageType: 'Diagram'
        },
        altText: {
          short: {
            text: 'Cross-section of drainage system...',
            generatedAt: '2025-12-27T14:35:00Z'
          },
          long: {
            text: 'Engineering cross-section showing drainage pipe installation and gravel bedding layers...',
            generatedAt: '2025-12-27T14:35:00Z'
          }
        },
        status: 'Completed'
      },
      {
        id: 'img_006',
        thumbnailUrl: 'https://images.unsplash.com/photo-1558618047-3c8c76bbb17e?w=200',
        metrics: {
          complexity: 'Simple',
          confidence: 96,
          imageType: 'Chart'
        },
        altText: {
          short: {
            text: 'Material quantity summary table...',
            generatedAt: '2025-12-27T14:40:00Z'
          },
          long: {
            text: 'Summary table of concrete, rebar, and formwork quantities for sidewalk construction...',
            generatedAt: '2025-12-27T14:40:00Z'
          }
        },
        status: 'Generated'
      },
      {
        id: 'img_007',
        thumbnailUrl: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=200',
        metrics: {
          complexity: 'Complex',
          confidence: 85,
          imageType: 'Illustration'
        },
        altText: {
          short: {
            text: 'Site preparation phasing diagram...',
            generatedAt: '2025-12-27T14:45:00Z'
          },
          long: {
            text: 'Multi-phase site preparation sequence showing excavation, utility relocation, and base preparation...',
            generatedAt: '2025-12-27T14:45:00Z'
          }
        },
        status: 'Reviewed'
      },
      {
        id: 'img_008',
        thumbnailUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
        metrics: {
          complexity: 'Medium',
          confidence: 89,
          imageType: 'Photo'
        },
        altText: {
          short: {
            text: 'Existing conditions survey...',
            generatedAt: '2025-12-27T14:50:00Z'
          },
          long: {
            text: 'Photographic survey of existing sidewalk conditions showing cracks and settlement...',
            generatedAt: '2025-12-27T14:50:00Z'
          }
        },
        status: 'Generated'
      },
      {
        id: 'img_009',
        thumbnailUrl: 'https://images.unsplash.com/photo-1570549717069-33bed2eb6f75?w=200',
        metrics: {
          complexity: 'Simple',
          confidence: 82,
          imageType: 'Chart'
        },
        altText: {
          short: {
            text: '',
            generatedAt: ''
          },
          long: {
            text: '',
            generatedAt: ''
          }
        },
        status: 'Blank'
      },
      {
        id: 'img_010',
        thumbnailUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=200',
        metrics: {
          complexity: 'Complex',
          confidence: 93,
          imageType: 'Diagram'
        },
        altText: {
          short: {
            text: 'Rebar placement schedule...',
            generatedAt: '2025-12-27T14:55:00Z'
          },
          long: {
            text: 'Detailed rebar placement schedule showing #4 and #5 bars with lap splice locations...',
            generatedAt: '2025-12-27T14:55:00Z'
          }
        },
        status: 'Completed'
      }, {
        id: 'img_010',
        thumbnailUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=200',
        metrics: {
          complexity: 'Complex',
          confidence: 93,
          imageType: 'Diagram'
        },
        altText: {
          short: {
            text: 'Rebar placement schedule...',
            generatedAt: '2025-12-27T14:55:00Z'
          },
          long: {
            text: 'Detailed rebar placement schedule showing #4 and #5 bars with lap splice locations...',
            generatedAt: '2025-12-27T14:55:00Z'
          }
        },
        status: 'Completed'
      }
      // ... (continues with 30 more images following similar patterns)
    ],
    pagination: {
      currentPage: 1,
      totalPages: 4,
      pageSize: 4,
      totalItems: 40
    },
    filters: {
      imageStatus: ['Show All Images', 'Blank', 'Generated', 'Reviewed', 'Completed'],
      imageTypes: ['All Types', 'Illustration', 'Diagram', 'Photo', 'Chart'],
      complexities: ['All Complexities', 'Simple', 'Medium', 'Complex']
    }
  },
  meta: {
    timestamp: '2025-12-27T15:00:00Z',
    version: '1.0.0'
  }
};
