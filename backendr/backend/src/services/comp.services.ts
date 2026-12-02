import { prisma } from "../config/Prisma";

export const compareSurgeriesService = async (
    name: string,
    city?: string,
    sort: string = "low"
) => {

    // 1. Find hospital-surgery entries matching the surgery name
    const entries = await prisma.hospitalSurgery.findMany({

        where: {

            surgery: {
                name: {
                    contains: name,
                    mode: "insensitive",
                },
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

        include: {
            surgery: true,
            hospital: true,
        },

        // Sort by price
        orderBy: {
            price:
                sort === "high"
                    ? "desc"
                    : "asc",
        },
    });


    // 2. No results
    if (entries.length === 0) {
        return {
            count: 0,
            cheapest: null,
            results: [],
        };
    }


    // 3. Find cheapest price
    const cheapestPrice = Math.min(
        ...entries.map(
            (entry) => entry.price
        )
    );


    // 4. Add comparison information
    const results = entries.map(
        (entry) => {

            const difference =
                entry.price - cheapestPrice;

            return {
                id: entry.id,

                surgeryName: entry.surgery.name,

                category: entry.surgery.category,

                price: entry.price,

                description:
                    entry.description ?? entry.surgery.description,

                hospital: {
                    id: entry.hospital.id,
                    name: entry.hospital.name,
                    city: entry.hospital.city,
                    address:
                        entry.hospital.address,
                    imageUrl:
                        entry.hospital.imageUrl,
                },

                // Smart comparison
                isLowestPrice:
                    entry.price ===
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
