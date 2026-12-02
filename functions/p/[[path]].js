import { shortRedirect } from '../_shared/short.js';
export const onRequest = ({ request }) => shortRedirect(request, 'p');
