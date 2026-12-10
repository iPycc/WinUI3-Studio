import React from 'react';
import { renderBasicInputPreview } from './previews/BasicInputPreviews';
import { renderTextNavStatusDialogPreview } from './previews/TextAndNavPreviews';
import { renderCollectionsLayoutPreview } from './previews/CollectionsLayoutPreviews';
import { renderSystemMediaDesignPreview } from './previews/SystemMediaDesignPreviews';

interface ControlPreviewProps {
  controlId: string;
  title: string;
}

export const ControlPreview: React.FC<ControlPreviewProps> = ({ controlId, title }) => {
  const rendered =
    renderBasicInputPreview(controlId) ??
    renderTextNavStatusDialogPreview(controlId) ??
    renderCollectionsLayoutPreview(controlId) ??
    renderSystemMediaDesignPreview(controlId);

  if (rendered) return <>{rendered}</>;

  return (
    <div className="fluent-card px-5 py-4 text-[13px] font-medium">
      {title}
    </div>
  );
};
