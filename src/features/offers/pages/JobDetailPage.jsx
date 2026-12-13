import { useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { getJob } from '../api.js';
import useOfferRequest from '../hooks/useOfferRequest.js';
import OfferDetails from '../components/OfferDetails.jsx';

export default function JobDetailPage() {
  const { id } = useParams();
  const load = useCallback((signal) => getJob(id, signal), [id]);
  const request = useOfferRequest(load);
  return <OfferDetails kind="JOB" request={request} />;
}
