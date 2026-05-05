import StaticPage from '@/components/StaticPage';

export default function ReturnsRefundsPage() {
  return (
    <StaticPage title="RETURNS & REFUNDS">
      <p style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '1.1rem' }}>
        We want you to love your Moren Club gear. If you are not completely satisfied with your purchase, we are here to help.
      </p>

      <h2>Return Policy</h2>
      <p>We accept returns within <strong>7–10 days</strong> from the date your order was delivered. To be eligible for a return, please ensure that:</p>
      <ul>
        <li>The product is <strong>unused, unwashed, and in its original condition</strong>.</li>
        <li>All original tags and labels are still attached.</li>
        <li>The product is in its original packaging.</li>
      </ul>
      <p><em>Note: Limited edition drops and sale items are considered final sale and cannot be returned unless defective.</em></p>

      <h2>Step-by-Step Return Process</h2>
      <ol style={{ paddingLeft: '1.5rem', marginBottom: '2rem', lineHeight: '1.8', color: 'var(--text-secondary)' }}>
        <li style={{ marginBottom: '1rem' }}><strong>Initiate the Return:</strong> Log into your Moren Club account, go to "Order History," and select the item(s) you wish to return. If you checked out as a guest, please email support@morenclub.com with your Order ID.</li>
        <li style={{ marginBottom: '1rem' }}><strong>Print the Label:</strong> Once your return request is approved, we will email you a prepaid shipping label.</li>
        <li style={{ marginBottom: '1rem' }}><strong>Pack the Item:</strong> Securely pack the item in its original packaging along with the packing slip.</li>
        <li style={{ marginBottom: '1rem' }}><strong>Ship it Back:</strong> Drop off the package at any authorized courier location.</li>
      </ol>

      <h2>Refund Timeline</h2>
      <p>Once we receive your returned item, our quality assurance team will inspect it within 2 business days. If approved, we will initiate a refund to your original method of payment.</p>
      <ul>
        <li><strong>Credit/Debit Cards:</strong> Please allow 5-7 business days for the refund to appear on your statement.</li>
        <li><strong>UPI/Net Banking:</strong> Refunds typically reflect within 2-3 business days.</li>
        <li><strong>Store Credit:</strong> Issued immediately upon approval.</li>
      </ul>

      <h2>Exchanges</h2>
      <p>If you need a different size or color, we recommend returning the original item for a refund and placing a new order. This ensures the item you want does not sell out while your return is in transit.</p>
    </StaticPage>
  );
}
