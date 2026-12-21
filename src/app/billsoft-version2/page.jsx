import { permanentRedirect } from 'next/navigation';

// The preview address: version 2 is now the main BillSoft page.
export default function BillsoftVersion2Page() {
  permanentRedirect('/billsoft');
}
