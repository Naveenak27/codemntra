export const formatDate = (dateString: string): string => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return `Generated: ${date.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: '2-digit', 
    day: '2-digit'
  })} ${date.toLocaleTimeString('en-US', { 
    hour: '2-digit', 
    minute: '2-digit' 
  })}`;
};

export const getComplexityColor = (complexity: string): 'error' | 'warning' | 'success' | 'default' => {
  switch (complexity) {
    case 'Complex':
      return 'error';
    case 'Medium':
      return 'warning';
    case 'Simple':
      return 'success';
    default:
      return 'default';
  }
};