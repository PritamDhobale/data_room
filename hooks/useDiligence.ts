import { useContext } from 'react';
import { DiligenceContext, DiligenceContextType } from '@/lib/context';

export function useDiligence(): DiligenceContextType {
  const context = useContext(DiligenceContext);
  if (!context) {
    throw new Error('useDiligence must be used within DiligenceProvider');
  }
  return context;
}
