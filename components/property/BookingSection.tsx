import { useState } from "react";

const BookingSection: React.FC<{ price: number }> = ({ price }) => {
    const [checkIn, setCheckIn] = useState("");
    const [checkOut, setCheckOut] = useState("");

    const nights = checkIn && checkOut
        ? Math.max(1, Math.round((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24)))
        : 0;

    const total = nights > 0 ? price * nights : price;

    return (
        <div className="bg-white border border-gray-300 rounded-xl shadow-xl p-6">
            <div className="flex items-baseline justify-between">
                <span className="text-2xl font-bold">${price}</span>
                <span className="text-gray-600">/ night</span>
            </div>

            <div className="mt-6 space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Check-in</label>
                    <input
                        type="date"
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        className="mt-1 w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700">Check-out</label>
                    <input
                        type="date"
                        value={checkOut}
                        min={checkIn}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="mt-1 w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                    />
                </div>
            </div>

            {nights > 0 && (
                <div className="mt-6 pt-4 border-t">
                    <div className="flex justify-between text-gray-700">
                        <span>{price} × {nights} nights</span>
                        <span>${total}</span>
                    </div>
                    <div className="mt-4 flex justify-between text-lg font-semibold">
                        <span>Total</span>
                        <span>${total}</span>
                    </div>
                </div>
            )}

            <button className="mt-6 w-full bg-rose-600 hover:bg-rose-700 text-white font-semibold py-4 rounded-lg transition">
                Reserve Now
            </button>

            <p className="text-center text-sm text-gray-500 mt-3">You won't be charged yet</p>
        </div>
    );
};

export default BookingSection;