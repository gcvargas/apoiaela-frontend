import { useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { getService } from '../api.js';
import useOfferRequest from '../hooks/useOfferRequest.js';
import OfferDetails from '../components/OfferDetails.jsx';

export default function ServiceDetailPage() {
  const { id } = useParams();
  const load = useCallback((signal) => getService(id, signal), [id]);
  const request = useOfferRequest(load);
  return <OfferDetails kind="SERVICE" request={request} />;
}
