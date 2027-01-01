import SaudiProductPage from '../../../components/saudi/SaudiProductPage';
import { pageMetadata } from '../../../lib/page-metadata';
import { SAUDI_PRODUCTS } from '../../../lib/saudi-products';

export const metadata = pageMetadata(SAUDI_PRODUCTS.crm);

export default function SaudiCrmPage() {
  return <SaudiProductPage id="crm" />;
}
