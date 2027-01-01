import SaudiProductPage from '../../../components/saudi/SaudiProductPage';
import { pageMetadata } from '../../../lib/page-metadata';
import { SAUDI_PRODUCTS } from '../../../lib/saudi-products';

export const metadata = pageMetadata(SAUDI_PRODUCTS.billsoft);

export default function SaudiBillsoftPage() {
  return <SaudiProductPage id="billsoft" />;
}
