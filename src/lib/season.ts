export type Season = 'summer' | 'autumn' | 'winter' | 'spring'
export type Hemisphere = 'north' | 'south'

const northern: Season[] = [
  'winter',
  'winter',
  'spring',
  'spring',
  'spring',
  'summer',
  'summer',
  'summer',
  'autumn',
  'autumn',
  'autumn',
  'winter',
]

const southernZones = [
  /^America\/(Sao_Paulo|Bahia|Fortaleza|Recife|Belem|Manaus|Cuiaba|Campo_Grande|Porto_Velho|Rio_Branco|Maceio|Araguaina|Santarem|Noronha|Eirunepe)$/,
  /^America\/Argentina\//,
  /^America\/(Buenos_Aires|Cordoba|Mendoza|Montevideo|Santiago|Punta_Arenas|Asuncion|La_Paz|Lima)$/,
  /^Australia\//,
  /^Antarctica\//,
  /^Pacific\/(Auckland|Chatham|Fiji|Tahiti|Tongatapu|Apia|Noumea|Norfolk|Easter|Pago_Pago|Port_Moresby)$/,
  /^Africa\/(Johannesburg|Maputo|Harare|Lusaka|Windhoek|Gaborone|Maseru|Mbabane|Luanda|Lubumbashi|Blantyre)$/,
  /^Indian\/(Mauritius|Reunion|Antananarivo|Comoro|Mayotte)$/,
  /^Atlantic\/(Stanley|South_Georgia)$/,
]

export const hemisphereOf = (timeZone?: string): Hemisphere =>
  timeZone && southernZones.some((zone) => zone.test(timeZone)) ? 'south' : 'north'

export const seasonOf = (date: Date, hemisphere: Hemisphere): Season =>
  northern[(date.getMonth() + (hemisphere === 'south' ? 6 : 0)) % 12]

export const currentSeason = (date = new Date()): Season =>
  seasonOf(date, hemisphereOf(Intl.DateTimeFormat().resolvedOptions().timeZone))
