import { Star } from "lucide-react";

const ReviewSection = ({ reviews }: { reviews: any[] }) => {
    if (!reviews || reviews.length === 0) {
        return <p className="text-gray-600">No reviews yet.</p>;
    }

    return (
        <div>
            <h2 className="text-2xl font-semibold mb-6">Guest Reviews</h2>
            <div className="space-y-8">
                {reviews.map((review, index) => (
                    <div key={index} className="flex gap-4">
                        <img
                            src={review.avatar}
                            alt={review.name}
                            className="w-12 h-12 rounded-full object-cover"
                        />
                        <div className="flex-1">
                            <div className="flex items-center justify-between">
                                <h4 className="font-semibold">{review.name}</h4>
                                <div className="flex">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`w-4 h-4 ${i < review.rating ? "fill-yellow-500 text-yellow-500" : "text-gray-300"}`}
                                        />
                                    ))}
                                </div>
                            </div>
                            <p className="text-sm text-gray-500 mt-1">{review.date}</p>
                            <p className="mt-3 text-gray-700 leading-relaxed">{review.comment}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ReviewSection;