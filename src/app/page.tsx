import BookingForm from '@/components/BookingForm';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 py-8 px-4 flex justify-center items-start">
      <div className="w-full max-w-lg">
        {/* Header Simples */}
        <div className="text-center mb-6">
          <h2 className="text-3xl font-extrabold text-teal-800">MAREH</h2>
          <p className="text-gray-500 uppercase tracking-widest text-xs mt-1">Home Management</p>
        </div>

        <BookingForm />

        <div className="text-center mt-8 text-gray-400 text-xs">
          <p>© 2024 Mareh. All rights reserved.</p>
        </div>
      </div>
    </main>
  );
}
