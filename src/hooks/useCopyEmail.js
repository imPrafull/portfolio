import { MAILTO, PROFILE } from '../data/profile';
import useCopy from './useCopy';

const openMailClient = () => window.location.assign(MAILTO);

export default function useCopyEmail() {
  return useCopy(PROFILE.email, openMailClient);
}
