import React, { useState } from 'react';
import { KanbanColumn } from '../components/KanbanColumn';
import { STATUS_ORDER } from '../data/constants';

export function KanbanPage({ apps, followUpDays, onChangeStatus, onSelectApp }) {
  const [dragId, setDragId] = useState(null);

  const handleDropStatus = (targetStatus) => {
    if (dragId) {
      onChangeStatus(dragId, targetStatus);
      setDragId(null);
    }
  };

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {STATUS_ORDER.map((status) => (
        <KanbanColumn
          key={status}
          status={status}
          applications={apps.filter((a) => a.statut === status)}
          followUpDays={followUpDays}
          onDragStartApp={setDragId}
          onDropStatus={handleDropStatus}
          onMoveStatus={onChangeStatus}
          onSelectApp={onSelectApp}
        />
      ))}
    </div>
  );
}
