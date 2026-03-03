export interface Product {
    id: number;
    name: string;
    category: "Necklaces" | "Earrings" | "Rings" | "Bracelets";
    price: number;
    image: string;
    featured?: boolean;
}

export const products: Product[] = [
    // FEATURED ITEMS (Shown on Home Page)
    {
        id: 1,
        name: "Royal Emerald Cascade",
        category: "Necklaces",
        price: 450,
        image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?q=80&w=1974&auto=format&fit=crop",
        featured: true,
    },
    {
        id: 2,
        name: "Celestial Pearl Bracelet",
        category: "Bracelets",
        price: 210,
        image: "https://images.unsplash.com/photo-1573408302185-9127b542333c?q=80&w=2070&auto=format&fit=crop",
        featured: true,
    },
    {
        id: 3,
        name: "Sapphire Dream Choker",
        category: "Necklaces",
        price: 320,
        image: "https://images.unsplash.com/photo-1616110660985-97219179837f?q=80&w=1974&auto=format&fit=crop",
        featured: true,
    },
    {
        id: 4,
        name: "Golden Infinity Band",
        category: "Rings",
        price: 120,
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=2070&auto=format&fit=crop",
        featured: true,
    },

    // ADDITIONAL ITEMS (Shown on Products Page)
    {
        id: 5,
        name: "Diamond Solitaire Studs",
        category: "Earrings",
        price: 180,
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1974&auto=format&fit=crop",
    },
    {
        id: 6,
        name: "Vintage Rose Gold Drop",
        category: "Earrings",
        price: 150,
        image: "https://images.unsplash.com/photo-1635767798638-3e25273a8236?q=80&w=1974&auto=format&fit=crop",
    },
    {
        id: 7,
        name: "Amethyst Crown Ring",
        category: "Rings",
        price: 195,
        image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?q=80&w=1974&auto=format&fit=crop",
    },
    {
        id: 8,
        name: "Midnight Onyx Bangle",
        category: "Bracelets",
        price: 280,
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=2070&auto=format&fit=crop",
    },
    {
        id: 9,
        name: "Ruby Victorian Pendant",
        category: "Necklaces",
        price: 390,
        image: "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?q=80&w=1974&auto=format&fit=crop",
    },
    {
        id: 10,
        name: "Sun-Kissed Topaz Loop",
        category: "Earrings",
        price: 140,
        image: "https://images.unsplash.com/photo-1588444837495-c6cf5f37ef4f?q=80&w=1974&auto=format&fit=crop",
    },
    {
        id: 12,
        name: "Silver Moonlight Studs",
        category: "Earrings",
        price: 95,
        image: "https://images.unsplash.com/photo-1630019011930-c726202c3468?q=80&w=1974&auto=format&fit=crop",
    },
    {
        id: 13,
        name: "Majestic Gold Torque",
        category: "Necklaces",
        price: 550,
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=2070&auto=format&fit=crop",
    },
    {
        id: 14,
        name: "Rose Quartz Eternity",
        category: "Rings",
        price: 165,
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=2070&auto=format&fit=crop",
    },
    {
        id: 15,
        name: "Champagne Diamond Halo",
        category: "Rings",
        price: 420,
        image: "https://images.unsplash.com/photo-1598560912005-53730aa3baad?q=80&w=1974&auto=format&fit=crop",
    },
    {
        id: 16,
        name: "Sultana Pearl Drop",
        category: "Earrings",
        price: 210,
        image: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?q=80&w=1974&auto=format&fit=crop",
    },
    {
        id: 17,
        name: "Gothic Velvet Choker",
        category: "Necklaces",
        price: 110,
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1974&auto=format&fit=crop",
    },
    {
        id: 18,
        name: "Gilded Leaf Bracelet",
        category: "Bracelets",
        price: 175,
        image: "https://images.unsplash.com/photo-1535162223425-f327318357be?q=80&w=2070&auto=format&fit=crop",
    },
    {
        id: 19,
        name: "Aurora Borealis Studs",
        category: "Earrings",
        price: 130,
        image: "https://images.unsplash.com/photo-1635767798474-326978433364?q=80&w=1974&auto=format&fit=crop",
    },
    {
        id: 20,
        name: "Crimson Garnet Band",
        category: "Rings",
        price: 240,
        image: "https://images.unsplash.com/photo-1603561596112-0a132b757442?q=80&w=2070&auto=format&fit=crop",
    },
    {
        id: 21,
        name: "Victorian Silver Locket",
        category: "Necklaces",
        price: 145,
        image: "https://images.unsplash.com/photo-1611085583191-a3b15820bb29?q=80&w=1974&auto=format&fit=crop",
    },
    {
        id: 22,
        name: "Emerald Cut Tennis",
        category: "Bracelets",
        price: 480,
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=2070&auto=format&fit=crop",
    }
];
