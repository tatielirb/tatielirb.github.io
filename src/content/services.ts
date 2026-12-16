import type messages from '@messages/pt.json'

type ServiceId = keyof typeof messages.services.items

/** Nomes dos ícones no Lucide. */
export type ServiceIcon =
  | 'app-window'
  | 'layers'
  | 'layout-grid'
  | 'message-circle'
  | 'pencil'
  | 'accessibility'
  | 'zap'
  | 'life-buoy'
  | 'monitor-smartphone'

export const services: { id: ServiceId; icon: ServiceIcon }[] = [
  { id: 'frontendDevelopment', icon: 'app-window' },
  { id: 'frontendArchitecture', icon: 'layers' },
  { id: 'designSystems', icon: 'layout-grid' },
  { id: 'technicalConsulting', icon: 'message-circle' },
  { id: 'uxProduct', icon: 'pencil' },
  { id: 'accessibility', icon: 'accessibility' },
  { id: 'performanceOptimization', icon: 'zap' },
  { id: 'codeRescue', icon: 'life-buoy' },
  { id: 'responsiveInterfaces', icon: 'monitor-smartphone' },
]
