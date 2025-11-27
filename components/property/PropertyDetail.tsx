import { PropertyProps } from "@/interfaces/index";
import BookingSection from "./BookingSection";
import ReviewSection from "./ReviewSection";
import { useState } from "react";
import { Star, MapPin, Users, Home, Wifi, Car, Tv, Kitchen } from "lucide-react";

const PropertyDetail: React.FC<{ property: PropertyProps }> = ({ property }) => {
    const [activeTab, setActiveTab] = useState<"description" | "amenities" | "reviews" | "host">("description");

    const amenitiesIcons: Record<string, JSX.Element> = {
        Wifi: <Wifi className="w-5 h-5" />,
        Kitchen: <Kitchen className="w-5 h-5" />,
        Parking: <Car className="w-5 h-5" />,
        TV: <Tv className="w-5 h-5" />,
    };

    return (
        <div className="container mx-auto px-4 py-8 max-w-7xl">
            {/* Header */}
            <div>
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900">{property.name}</h1>
                <div className="flex flex-wrap items-center gap-4 mt-3 text-gray-700">
                    <div className="flex items-center gap-1">
                        <Star className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                        <span className="font-semibold">{property.rating}</span>
                        <span className="text-sm">({property.reviewsCount} reviews)</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <MapPin className="w-5 h-5" />
                        <span>
              {property.address.street}, {property.address.city}, {property.address.country}
            </span>
                    </div>
                </div>
            </div>

            {/* Image Gallery */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                <img
                    src={property.images[0] || property.image}
                    alt={property.name}
                    className="w-full h-96 md:h-full object-cover rounded-xl shadow-lg"
                />
                <div className="grid grid-cols-2 gap-4">
                    {property.images.slice(1, 5).map((img, i) => (
                        <img
                            key={i}
                            src={img}
                            alt={`${property.name} ${i + 2}`}
                            className="w-full h-48 object-cover rounded-lg shadow"
                        />
                    ))}
                </div>
            </div>

            {/* Main Content & Booking Sidebar */}
            <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Left: Details */}
                <div className="lg:col-span-2">
                    {/* Tabs */}
                    <div className="border-b border-gray-300">
                        <div className="flex space-x-8">
                            {["description", "amenities", "reviews", "host"].map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab as any)}
                                    className={`pb-4 px-2 capitalize font-medium transition-colors border-b-2 ${
                                        activeTab === tab
                                            ? "border-black text-black"
                                            : "border-transparent text-gray-500 hover:text-gray-700"
                                    }`}
                                >
                                    {tab === "host" ? "About Host" : tab}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="mt-8">
                        {activeTab === "description" && (
                            <div>
                                <h2 className="text-2xl font-semibold mb-4">About this place</h2>
                                <p className="text-gray-700 leading-relaxed">{property.description}</p>
                                <div className="mt-6 flex items-center gap-6 text-gray-600">
                                    <div className="flex items-center gap-2">
                                        <Users className="w-6 h-6" />
                                        <span>{property.guests} guests</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Home className="w-6 h-6" />
                                        <span>{property.bedrooms} bedrooms</span>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === "amenities" && (
                            <div>
                                <h2 className="text-2xl font-semibold mb-6">What this place offers</h2>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {property.amenities.map((amenity, i) => (
                                        <div key={i} className="flex items-center gap-3 text-gray-700">
                                            {amenitiesIcons[amenity] || <div className="w-5 h-5 bg-gray-400 rounded-full" />}
                                            <span>{amenity}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab === "reviews" && <ReviewSection reviews={property.reviews} />}

                        {activeTab === "host" && (
                            <div className="flex items-start gap-6">
                                <img
                                    src={property.host.avatar}
                                    alt={property.host.name}
                                    className="w-20 h-20 rounded-full"
                                />
                                <div>
                                    <h3 className="text-xl font-semibold">Hosted by {property.host.name}</h3>
                                    <p className="text-gray-600 mt-2">{property.host.bio}</p>
                                    <div className="mt-3 text-sm text-gray-500">
                                        <p>Joined in {property.host.joinedYear}</p>
                                        <p className="flex items-center gap-1">
                                            <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                                            {property.host.rating} • {property.host.reviewCount} reviews
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Right: Booking Section (Sticky on large screens) */}
                <div className="lg:col-span-1">
                    <div className="sticky top-24">
                        <BookingSection price={property.price} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PropertyDetail;