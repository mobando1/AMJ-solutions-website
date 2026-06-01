import BookingButtonModal from '../BookingButtonModal';

export default function BookingButtonModalExample() {
  return (
    <div className="p-8 space-y-4">
      <BookingButtonModal />
      <BookingButtonModal variant="outline" buttonText="Schedule Now" />
    </div>
  );
}
