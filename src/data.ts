export type Product = {
    id: string;
    name: string;
    tagline: string;
    description: string;
    price: number;
    category: "snowboards" | "splitboards" | "apparel";
    line: string;
    terrain: string;
    camber: string;
    sizes: string[];
    image: string;
    label?: string;
    color: string;
};

const boardPhotos: Record<string, string> = {
    otto: "KORUA-Shapes_Web-ProductImages_PNG-MainImage_1000x2246px_Classic-Line_Otto-53_pdp_2025-26_450x.png?v=1758332052",
    transition:
        "KORUA-Shapes_Web-ProductImages_PNG-MainImage_1000x2246px_Classic-Line_TransitionFinder-50_pdp_2025-26_450x.png?v=1758330378",
    cafe: "KORUA-Shapes_Web-ProductImages_PNG-MainImage_1000x2246px_Classic-Line_CafeRacer-50_pdp_2025-26_450x.png?v=1758335554",
    dart: "KORUA-Shapes_Web-ProductImages_PNG-MainImage_1000x2246px_Classic-Line_Dart-47_pdp_2025-26_450x.png?v=1758336834",
    pencil: "KORUA-Shapes_Web-ProductImages_PNG-MainImage_1000x2246px_Classic-Line_Pencil-38_pdp_2025-26_450x.png?v=1758333164",
};
const board = (
    id: string,
    name: string,
    tagline: string,
    price: number,
    terrain: string,
    sizes: string[],
    color: string,
    label?: string,
): Product => ({
    id,
    name,
    tagline,
    price,
    terrain,
    sizes,
    color,
    label,
    category: "snowboards",
    line: id.endsWith("plus") ? "Plus" : "Classic",
    camber: "Float Camber",
    description: `${tagline}. Shaped to make every turn feel like the reason you came up here. A versatile KORUA outline pairs a responsive wood core with a smooth, predictable flex for creative riding from first chair to last light.`,
    image: boardPhotos[id]
        ? `https://koruashapes.com/cdn/shop/files/${boardPhotos[id]}`
        : `https://images.unsplash.com/photo-${({ otto: "1517299321609-52687d1bc55a", transition: "1517836357463-d25dfeac3438", cafe: "1519681393784-d120267933ba", dart: "1464822759023-fed622ff2c3b", pencil: "1454496522488-7a8e488e8606", apollo: "1464278533981-50106e6176b1", rocket: "1464822759023-fed622ff2c3b", stork: "1519681393784-d120267933ba", pintonic: "1454496522488-7a8e488e8606", ottoPlus: "1517299321609-52687d1bc55a", transitionPlus: "1464278533981-50106e6176b1", dartPlus: "1464822759023-fed622ff2c3b", pencilPlus: "1454496522488-7a8e488e8606", cafePlus: "1519681393784-d120267933ba", bullet: "1464278533981-50106e6176b1" } as Record<string, string>)[id] || "1519681393784-d120267933ba"}?auto=format&fit=crop&w=1100&q=85`,
});

export const products: Product[] = [
    board(
        "otto",
        "Otto",
        "A freestyle carving love affair",
        499,
        "Freestyle",
        ["148", "153", "157", "161", "164"],
        "#dce8eb",
        "BEST SELLER",
    ),
    board(
        "transition",
        "Transition Finder",
        "Airtime, soulturns & trenches",
        499,
        "All mountain",
        ["150", "154", "157", "160"],
        "#cbd8db",
    ),
    board(
        "cafe",
        "Café Racer",
        "A modern all-mountain ripper",
        549,
        "Piste",
        ["150", "156", "159", "164"],
        "#e9dfd0",
    ),
    board(
        "dart",
        "Dart",
        "A swallow tail from the future",
        549,
        "Powder",
        ["147", "152", "156", "160", "164"],
        "#e7e7df",
    ),
    board(
        "pencil",
        "Pencil",
        "The Swiss army knife of snowboards",
        549,
        "All mountain",
        ["147", "153", "159", "164"],
        "#d9e1e1",
    ),
    board(
        "apollo",
        "Apollo",
        "A true asymmetrical snowboard",
        749,
        "All mountain",
        ["157", "162"],
        "#d1dee3",
        "NEW SHAPE",
    ),
    board(
        "rocket",
        "Pocket Rocket",
        "A maneuverable mini-rocket",
        599,
        "Freestyle",
        ["129"],
        "#eee4d5",
    ),
    board(
        "stork",
        "Størk",
        "A deeper swallowtail for deeper turns",
        749,
        "Powder",
        ["162", "168", "178"],
        "#d5e0e4",
    ),
    board(
        "pintonic",
        "Pin Tonic",
        "A modern pin-tail for everyone",
        549,
        "Powder",
        ["159", "166", "172"],
        "#e5e1d8",
    ),
    board(
        "ottoPlus",
        "Otto Plus",
        "An ultralight freestyle shape",
        899,
        "Freestyle",
        ["157", "161"],
        "#e8dfd0",
        "PLUS SERIES",
    ),
    board(
        "transitionPlus",
        "Transition Finder Plus",
        "Lightweight transition magnet",
        899,
        "All mountain",
        ["154", "157"],
        "#d9e5e8",
        "PLUS SERIES",
    ),
    board(
        "dartPlus",
        "Dart Plus",
        "A high-performance swallowtail",
        899,
        "Powder",
        ["156", "164"],
        "#e6e1d8",
        "PLUS SERIES",
    ),
    board(
        "pencilPlus",
        "Pencil Plus",
        "The jack of all trades",
        899,
        "All mountain",
        ["159", "164"],
        "#e7e4d9",
        "PLUS SERIES",
    ),
    board(
        "cafePlus",
        "Café Racer Plus",
        "Titanium precision",
        949,
        "Piste",
        ["159"],
        "#e2e7e6",
        "PLUS SERIES",
    ),
    board(
        "bullet",
        "Bullet Train Plus",
        "Softboot carving at its best",
        949,
        "Piste",
        ["160"],
        "#d3dfdf",
        "PLUS SERIES",
    ),
];

export const splitboards: Product[] = products
    .filter((p) =>
        ["transition", "dart", "pencil", "pintonic", "ottoPlus"].includes(p.id),
    )
    .map((p, i) => ({
        ...p,
        id: `split-${p.id}`,
        name: [
            "Transition Finder Split",
            "Dart Split",
            "Pencil Split",
            "Pin Tonic Split",
            "Otto Split",
        ][i],
        category: "splitboards",
        price: p.price + 200,
        label: i === 0 ? "TOURING FAVOURITE" : undefined,
    }));
export const apparel: Product[] = [
    {
        id: "shell-jacket",
        name: "Rider Shell Jacket",
        tagline: "Made for long days outside",
        description:
            "A weatherproof mountain layer with a clean, considered fit.",
        price: 329,
        category: "apparel",
        line: "Outerwear",
        terrain: "All conditions",
        camber: "",
        sizes: ["S", "M", "L", "XL"],
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1000&q=85",
        color: "#dbe5e6",
        label: "NEW",
    },
    {
        id: "fleece",
        name: "Pile Fleece",
        tagline: "Warmth between the storms",
        description: "An easy mid-layer with room to move and settle in.",
        price: 169,
        category: "apparel",
        line: "Layers",
        terrain: "Everyday",
        camber: "",
        sizes: ["S", "M", "L", "XL"],
        image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=1000&q=85",
        color: "#e7e1d6",
    },
    {
        id: "beanie",
        name: "Merino Beanie",
        tagline: "A little warmth for the lift",
        description:
            "Soft merino wool knit, made to live in your jacket pocket.",
        price: 49,
        category: "apparel",
        line: "Accessories",
        terrain: "Everyday",
        camber: "",
        sizes: ["One size"],
        image: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?auto=format&fit=crop&w=1000&q=85",
        color: "#dfdfd7",
    },
    {
        id: "tee",
        name: "Shapes Tee",
        tagline: "For off the mountain hours",
        description: "A substantial organic cotton tee with a relaxed fit.",
        price: 59,
        category: "apparel",
        line: "Everyday",
        terrain: "Everyday",
        camber: "",
        sizes: ["S", "M", "L", "XL"],
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1000&q=85",
        color: "#e9e7df",
    },
];
export const allProducts = [...products, ...splitboards, ...apparel];
export const money = (amount: number) =>
    `€${amount.toLocaleString("en-US")}.00`;
export const photo = {
    hero: "https://freerideworldtour.pics/cdn-cgi/image/width%3D2560%2Cquality%3D90%2Cformat%3Dauto/https%3A/www.freerideworldtour.com/wp-content/uploads/2023/10/FWT21_VERBIER_JBERNARD_AO9I7559-1-scaled.jpg",
    rider: "https://images.ctfassets.net/ukaa6ik2569a/3dbTdk3cTNsIXU3pPH7Wmw/1d6c4bd34d068871bb9679fea5702853/Geraldine-Fasnacht-Story.jpg?f=center&fit=fill&fm=jpg&q=80&w=1800",
    mountain:
        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2000&q=88",
    snow: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=2000&q=88",
    backcountry:
        "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=1800&q=88",
};
