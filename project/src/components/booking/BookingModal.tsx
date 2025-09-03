import { useState } from 'react';
import { X, CreditCard, Calendar, User, Mail, Phone } from 'lucide-react';
import { formatCurrency, CURRENCIES } from '../../lib/utils';
import { RazorpayBookingModal } from './RazorpayBookingModal';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  tripDetails: {
    destination: string;
    startDate: string;
    endDate: string;
    totalPrice: number;
    packageName?: string;
    duration?: number;
  };
  selectedCurrency: string;
}

export function BookingModal({ isOpen, onClose, tripDetails, selectedCurrency }: BookingModalProps) {
  const [showRazorpayModal, setShowRazorpayModal] = useState(false);

  if (!isOpen) return null;

  const handlePayWithRazorpay = () => {
    setShowRazorpayModal(true);
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg w-full max-w-md p-6 relative">
          <button
            onClick={onClose}
            className="absolute right-4 top-4 text-gray-500 hover:text-gray-700"
          >
            <X size={20} />
          </button>

          <h2 className="text-2xl font-bold mb-6">Choose Payment Method</h2>

          <div className="space-y-4">
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-semibold mb-2">Trip Summary</h3>
              <div className="space-y-1 text-sm text-gray-600">
                <p><strong>Destination:</strong> {tripDetails.destination}</p>
                <p><strong>Dates:</strong> {tripDetails.startDate} to {tripDetails.endDate}</p>
                {tripDetails.duration && <p><strong>Duration:</strong> {tripDetails.duration} days</p>}
              </div>
              <div className="mt-3 pt-3 border-t border-gray-200">
                <div className="flex justify-between items-center">
                  <span className="font-semibold">Total Amount:</span>
                  <span className="text-xl font-bold text-primary-600">
                    {formatCurrency(tripDetails.totalPrice, selectedCurrency)}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <button
                onClick={handlePayWithRazorpay}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors flex items-center justify-center"
              >
                <CreditCard size={20} className="mr-2" />
                Pay with Razorpay
              </button>
              
              <div className="text-center">
                <p className="text-xs text-gray-500">
                  Secure payment powered by Razorpay
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Supports UPI, Cards, Net Banking & Wallets
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <RazorpayBookingModal
        isOpen={showRazorpayModal}
        onClose={() => {
          setShowRazorpayModal(false);
          onClose();
        }}
        tripDetails={tripDetails}
        selectedCurrency={selectedCurrency}
      />
    </>
  );
}