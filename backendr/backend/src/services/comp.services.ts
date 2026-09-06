import { prisma } from "../config/Prisma";

export const compareSurgeriesService = async (
    name: string,
    city?: string,
    sort: string = "low"
) => {

    // 1. Find surgeries
    const surgeries = await prisma.surgery.findMany({

        where: {

            // Search surgery name
            name: {
                contains: name,
                mode: "insensitive",
            },

            // If city is given, filter hospitals by city
            ...(city && {
                hospital: {
                    city: {
                        contains: city,
                        mode: "insensitive",
                    },
                },
            }),
        },

        // Get hospital information
        include: {
            hospital: true,
        },

        // Sort by price
        orderBy: {
            basePrice:
                sort === "high"
                    ? "desc"
                    : "asc",
        },
    });


    // 2. No results
    if (surgeries.length === 0) {
        return {
            count: 0,
            cheapest: null,
            results: [],
        };
    }


    // 3. Find cheapest price
    const cheapestPrice = Math.min(
        ...surgeries.map(
            (surgery) => surgery.basePrice
        )
    );


    // 4. Add comparison information
    const results = surgeries.map(
        (surgery) => {

            const difference =
                surgery.basePrice - cheapestPrice;

            return {
                id: surgery.id,

                surgeryName: surgery.name,

                category: surgery.category,

                price: surgery.basePrice,

                description:
                    surgery.description,

                hospital: {
                    id: surgery.hospital.id,
                    name: surgery.hospital.name,
                    city: surgery.hospital.city,
                    address:
                        surgery.hospital.address,
                    imageUrl:
                        surgery.hospital.imageUrl,
                },

                // Smart comparison
                isLowestPrice:
                    surgery.basePrice ===
                    cheapestPrice,

                priceDifference:
                    difference,
            };
        }
    );


    // 5. Cheapest surgery
    const cheapest = results.find(
        (item) => item.isLowestPrice
    );


    return {
        count: results.length,
        cheapest,
        results,
    };
};