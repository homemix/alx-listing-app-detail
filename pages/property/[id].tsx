import { PROPERTYLISTINGSAMPLE } from "@/constants/index";
import { useRouter } from "next/router";
import PropertyDetail from "@/components/property/PropertyDetail";
import { PropertyProps } from "@/interfaces";

export default function PropertyPage() {
    const router = useRouter();
    const { id } = router.query;

    // Find property by name (or you can switch to id if using numeric IDs later)
    const property: PropertyProps | undefined = PROPERTYLISTINGSAMPLE.find(
        (item) => item.id === Number(id) || item.name === id
    );

    if (!property) {
        return (
            <div className="container mx-auto p-6 text-center text-xl text-gray-600">
                Property not found
            </div>
        );
    }

    return <PropertyDetail property={property} />;
}