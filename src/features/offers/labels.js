export const modalities = {
  IN_PERSON: 'Presencial',
  ONLINE: 'Online',
  HYBRID: 'Híbrido',
  REMOTE: 'Remoto',
};

export function formatLocation(offer) {
  if (offer.city && offer.state) return offer.city + '/' + offer.state;
  return offer.modality === 'REMOTE' ? null : 'Local não informado';
}
