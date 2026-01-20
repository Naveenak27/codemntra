import React, { useState } from 'react';
import { Box, Typography, TextField, IconButton } from '@mui/material';
import { Edit as EditIcon, Check as CheckIcon, Close as CloseIcon } from '@mui/icons-material';
import { formatDate } from '../../utils/helpers';

interface EditableCellProps {
  text: string;
  generatedAt: string;
  onSave: (text: string) => void;
}

const EditableCell: React.FC<EditableCellProps> = ({ text, generatedAt, onSave }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(text);

  const handleSave = () => {
    onSave(editValue);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditValue(text);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <Box>
        <TextField
          fullWidth
          multiline
          rows={3}
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          size="small"
        />
        <Box display="flex" gap={1} mt={1}>
          <IconButton size="small" onClick={handleSave} color="primary">
            <CheckIcon fontSize="small" />
          </IconButton>
          <IconButton size="small" onClick={handleCancel}>
            <CloseIcon fontSize="small" />
          </IconButton>
        </Box>
      </Box>
    );
  }

  return (
    <Box>
      <Box display="flex" alignItems="start" gap={1}>
        <Typography variant="body2" sx={{ flex: 1 }}>
          {text || <em style={{ color: '#9CA3AF' }}>No text</em>}
        </Typography>
        <IconButton
          size="small"
          onClick={() => setIsEditing(true)}
          sx={{ color: '#9333EA' }}
        >
          <EditIcon fontSize="small" />
        </IconButton>
      </Box>
      {generatedAt && (
        <Typography variant="caption" color="text.secondary">
          {formatDate(generatedAt)}
        </Typography>
      )}
    </Box>
  );
};

export default EditableCell;