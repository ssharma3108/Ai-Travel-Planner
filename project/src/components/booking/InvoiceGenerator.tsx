import { useRef } from 'react';
import { Download, Printer, Mail, Share2, CheckCircle, X } from 'lucide-react';
import { formatCurrency, formatDate } from '../../lib/utils';

interface InvoiceGeneratorProps {
  paymentDetails: {
    paymentId: string;
    orderId: string;
    amount: number;
    currency: string;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    paymentDate: Date;
  };
  tripDetails: {
    destination: string;
    startDate: string;
    endDate: string;
    packageName?: string;
    duration?: number;
  };
  onClose: () => void;
}

export function InvoiceGenerator({ paymentDetails, tripDetails, onClose }: InvoiceGeneratorProps) {
  const invoiceRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    const printContent = invoiceRef.current?.innerHTML || '';
    const printWindow = window.open('', '_blank');
    
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>TravelAI - Payment Receipt</title>
            <style>
              body { font-family: Arial, sans-serif; margin: 0; padding: 20px; }
              .invoice-container { max-width: 800px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; }
              .header { display: flex; justify-content: space-between; margin-bottom: 20px; }
              .logo { font-size: 24px; font-weight: bold; }
              .title { text-align: center; margin: 20px 0; }
              .details { margin-bottom: 20px; }
              .details-row { display: flex; margin-bottom: 8px; }
              .details-label { width: 150px; font-weight: bold; }
              .summary { border-top: 1px solid #e2e8f0; padding-top: 20px; }
              .total { font-size: 18px; font-weight: bold; margin-top: 10px; }
              .footer { margin-top: 40px; text-align: center; color: #64748b; font-size: 14px; }
              .success-badge { background-color: #dcfce7; color: #166534; padding: 8px 16px; border-radius: 9999px; display: inline-block; margin-bottom: 20px; }
            </style>
          </head>
          <body>
            ${printContent}
          </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.focus();
      printWindow.print();
    }
  };

  const handleDownload = () => {
    const invoiceContent = invoiceRef.current?.outerHTML || '';
    const blob = new Blob([`
      <html>
        <head>
          <title>TravelAI - Payment Receipt</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 0; padding: 20px; }
            .invoice-container { max-width: 800px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; }
            .header { display: flex; justify-content: space-between; margin-bottom: 20px; }
            .logo { font-size: 24px; font-weight: bold; }
            .title { text-align: center; margin: 20px 0; }
            .details { margin-bottom: 20px; }
            .details-row { display: flex; margin-bottom: 8px; }
            .details-label { width: 150px; font-weight: bold; }
            .summary { border-top: 1px solid #e2e8f0; padding-top: 20px; }
            .total { font-size: 18px; font-weight: bold; margin-top: 10px; }
            .footer { margin-top: 40px; text-align: center; color: #64748b; font-size: 14px; }
            .success-badge { background-color: #dcfce7; color: #166534; padding: 8px 16px; border-radius: 9999px; display: inline-block; margin-bottom: 20px; }
          </style>
        </head>
        <body>
          ${invoiceContent}
        </body>
      </html>
    `], { type: 'text/html' });
    
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `TravelAI_Invoice_${paymentDetails.paymentId}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleEmailInvoice = () => {
    // In a real application, this would call an API to send the invoice via email
    alert(`Invoice would be emailed to ${paymentDetails.customerEmail}`);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-3xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Payment Receipt</h2>
            <div className="flex items-center space-x-2">
              <button
                onClick={handlePrint}
                className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full"
                title="Print Invoice"
              >
                <Printer size={20} />
              </button>
              <button
                onClick={handleDownload}
                className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full"
                title="Download Invoice"
              >
                <Download size={20} />
              </button>
              <button
                onClick={handleEmailInvoice}
                className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full"
                title="Email Invoice"
              >
                <Mail size={20} />
              </button>
              <button
                onClick={onClose}
                className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full"
                title="Close"
              >
                <X size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="p-6">
          <div ref={invoiceRef} className="invoice-container">
            <div className="text-center mb-6">
              <div className="inline-flex items-center bg-green-100 text-green-800 px-4 py-2 rounded-full">
                <CheckCircle size={20} className="mr-2" />
                Payment Successful
              </div>
            </div>

            <div className="flex justify-between items-start mb-8">
              <div>
                <div className="text-2xl font-bold text-primary-600 flex items-center">
                  TravelAI
                </div>
                <p className="text-gray-600 mt-1">Mathura, India</p>
                <p className="text-gray-600">+91 78179 33966</p>
                <p className="text-gray-600">ssharma80589024@gmail.com</p>
              </div>
              <div className="text-right">
                <h3 className="text-lg font-semibold">Receipt</h3>
                <p className="text-gray-600">#{paymentDetails.paymentId.substring(0, 8)}</p>
                <p className="text-gray-600">Date: {paymentDetails.paymentDate.toLocaleDateString()}</p>
              </div>
            </div>

            <div className="mb-8">
              <h4 className="text-lg font-semibold mb-3">Customer Information</h4>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Name</p>
                    <p className="font-medium">{paymentDetails.customerName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="font-medium">{paymentDetails.customerEmail}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Phone</p>
                    <p className="font-medium">{paymentDetails.customerPhone}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Payment Method</p>
                    <p className="font-medium">Razorpay</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mb-8">
              <h4 className="text-lg font-semibold mb-3">Trip Details</h4>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Destination</p>
                    <p className="font-medium">{tripDetails.destination}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Package</p>
                    <p className="font-medium">{tripDetails.packageName || 'Custom Trip'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Travel Dates</p>
                    <p className="font-medium">{formatDate(tripDetails.startDate)} - {formatDate(tripDetails.endDate)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Duration</p>
                    <p className="font-medium">{tripDetails.duration || 'Custom'} days</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mb-8">
              <h4 className="text-lg font-semibold mb-3">Payment Details</h4>
              <div className="overflow-x-auto">
                <table className="min-w-full bg-white">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                      <th className="py-3 px-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    <tr>
                      <td className="py-4 px-4">
                        <div className="font-medium">{tripDetails.packageName || 'Travel Package'}</div>
                        <div className="text-sm text-gray-500">{tripDetails.destination}</div>
                      </td>
                      <td className="py-4 px-4 text-right">{formatCurrency(paymentDetails.amount, paymentDetails.currency)}</td>
                    </tr>
                  </tbody>
                  <tfoot className="bg-gray-50">
                    <tr>
                      <td className="py-3 px-4 text-right font-semibold">Total</td>
                      <td className="py-3 px-4 text-right font-semibold">{formatCurrency(paymentDetails.amount, paymentDetails.currency)}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            <div className="mb-8">
              <h4 className="text-lg font-semibold mb-3">Payment Information</h4>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Payment ID</p>
                    <p className="font-medium">{paymentDetails.paymentId}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Order ID</p>
                    <p className="font-medium">{paymentDetails.orderId}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Payment Date</p>
                    <p className="font-medium">{paymentDetails.paymentDate.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Status</p>
                    <p className="font-medium text-green-600">Paid</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-6 text-center">
              <p className="text-gray-600 mb-2">Thank you for booking with TravelAI!</p>
              <p className="text-sm text-gray-500">For any questions or assistance, please contact our support team.</p>
              <p className="text-sm text-gray-500 mt-4">© {new Date().getFullYear()} TravelAI. All rights reserved.</p>
            </div>
          </div>

          <div className="flex justify-center mt-8">
            <button
              onClick={onClose}
              className="btn btn-primary"
            >
              Return to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}