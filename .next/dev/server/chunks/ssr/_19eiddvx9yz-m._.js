(()=>{"use strict";module.exports=["[project]/components/products/Catalog.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Catalog
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-ssr] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$products$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/products.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
function Tile({ p, src, tint }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
        className: "group flex flex-col",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                href: `/products/${p.slug}`,
                className: "block",
                children: src ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "relative block aspect-[4/3] overflow-hidden",
                            style: {
                                backgroundColor: tint
                            },
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                src: src,
                                alt: p.name,
                                fill: true,
                                sizes: "(max-width: 1024px) 50vw, 25vw",
                                className: "object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                            }, void 0, false, {
                                fileName: "[project]/components/products/Catalog.tsx",
                                lineNumber: 17,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/products/Catalog.tsx",
                            lineNumber: 16,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "mt-4 block font-bold underline-offset-4 group-hover:underline",
                            children: p.name
                        }, void 0, false, {
                            fileName: "[project]/components/products/Catalog.tsx",
                            lineNumber: 19,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/products/Catalog.tsx",
                    lineNumber: 15,
                    columnNumber: 11
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "flex aspect-[4/3] items-end p-4 sm:p-6",
                    style: {
                        backgroundColor: tint
                    },
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "h3 underline-offset-4 group-hover:underline",
                        children: p.name
                    }, void 0, false, {
                        fileName: "[project]/components/products/Catalog.tsx",
                        lineNumber: 23,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/products/Catalog.tsx",
                    lineNumber: 22,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/products/Catalog.tsx",
                lineNumber: 13,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                href: `/contact?product=${p.slug}`,
                className: "mt-1 self-start py-1 text-sm text-muted underline",
                children: [
                    "Enquire",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "sr-only",
                        children: [
                            " about ",
                            p.name
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/products/Catalog.tsx",
                        lineNumber: 27,
                        columnNumber: 118
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/products/Catalog.tsx",
                lineNumber: 27,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/products/Catalog.tsx",
        lineNumber: 12,
        columnNumber: 5
    }, this);
}
/** Each category has its own arrangement so the catalogue does not read as one repeated grid. */ const columns = {
    "fresh-produce": "grid-cols-2 lg:grid-cols-4",
    "fish-seafood": "grid-cols-1 sm:grid-cols-2",
    "nuts-commodities": "grid-cols-2 lg:grid-cols-4",
    "spices-dried": "grid-cols-2 sm:grid-cols-3",
    seeds: "grid-cols-2 lg:grid-cols-4",
    jute: "grid-cols-2 sm:grid-cols-3",
    other: "grid-cols-2 sm:grid-cols-3"
};
function Catalog({ images }) {
    const [query, setQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const q = query.trim().toLowerCase();
    const found = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$products$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["products"].filter((p)=>p.name.toLowerCase().includes(q));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "wrap py-12",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                className: "block max-w-md text-sm font-bold",
                children: [
                    "Search products",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        type: "search",
                        className: "control text-base",
                        value: query,
                        onChange: (e)=>setQuery(e.target.value)
                    }, void 0, false, {
                        fileName: "[project]/components/products/Catalog.tsx",
                        lineNumber: 52,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/products/Catalog.tsx",
                lineNumber: 50,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                role: "status",
                className: "mt-3 text-sm text-muted",
                children: q ? `${found.length} of ${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$products$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["products"].length} products match.` : `${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$products$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["products"].length} products.`
            }, void 0, false, {
                fileName: "[project]/components/products/Catalog.tsx",
                lineNumber: 54,
                columnNumber: 7
            }, this),
            !found.length && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mt-8",
                children: [
                    "No product matches “",
                    query,
                    "”. Clear the search, or ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        href: "/contact?product=other",
                        className: "link",
                        children: "ask us about it"
                    }, void 0, false, {
                        fileName: "[project]/components/products/Catalog.tsx",
                        lineNumber: 56,
                        columnNumber: 80
                    }, this),
                    "."
                ]
            }, void 0, true, {
                fileName: "[project]/components/products/Catalog.tsx",
                lineNumber: 56,
                columnNumber: 9
            }, this),
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$products$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["categories"].map((c)=>{
                const list = found.filter((p)=>p.categoryId === c.id);
                if (!list.length) return null;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    id: c.id,
                    "aria-labelledby": `${c.id}-title`,
                    className: "mt-14 border-t-2 border-ink pt-8 md:mt-20",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mb-8 grid gap-3 md:grid-cols-2 md:items-end",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    id: `${c.id}-title`,
                                    className: "h2",
                                    children: c.name
                                }, void 0, false, {
                                    fileName: "[project]/components/products/Catalog.tsx",
                                    lineNumber: 64,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-muted",
                                    children: c.text
                                }, void 0, false, {
                                    fileName: "[project]/components/products/Catalog.tsx",
                                    lineNumber: 65,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/products/Catalog.tsx",
                            lineNumber: 63,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                            className: `grid gap-x-5 gap-y-8 ${columns[c.id]}`,
                            children: list.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Tile, {
                                    p: p,
                                    src: images[p.slug],
                                    tint: c.tint
                                }, p.slug, false, {
                                    fileName: "[project]/components/products/Catalog.tsx",
                                    lineNumber: 68,
                                    columnNumber: 32
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/components/products/Catalog.tsx",
                            lineNumber: 67,
                            columnNumber: 13
                        }, this)
                    ]
                }, c.id, true, {
                    fileName: "[project]/components/products/Catalog.tsx",
                    lineNumber: 62,
                    columnNumber: 11
                }, this);
            })
        ]
    }, void 0, true, {
        fileName: "[project]/components/products/Catalog.tsx",
        lineNumber: 49,
        columnNumber: 5
    }, this);
}
}),"[project]/lib/products.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "categories",
    ()=>categories,
    "categoryOf",
    ()=>categoryOf,
    "products",
    ()=>products,
    "productsIn",
    ()=>productsIn,
    "slugify",
    ()=>slugify
]);
const categories = [
    {
        id: "fresh-produce",
        name: "Fresh Agricultural Products",
        short: "Fresh produce",
        text: "Vegetables, fruit and root crops from Bangladesh’s farmland.",
        tint: "#e6f1dc"
    },
    {
        id: "fish-seafood",
        name: "Fish & Seafood",
        short: "Seafood",
        text: "Frozen fish for international buyers.",
        tint: "#dfeaec"
    },
    {
        id: "nuts-commodities",
        name: "Nuts & Agricultural Commodities",
        short: "Nuts and maize",
        text: "Nuts and maize for trade buyers.",
        tint: "#f3e7d3"
    },
    {
        id: "spices-dried",
        name: "Spices & Dried Products",
        short: "Spices",
        text: "Dried spices and roots.",
        tint: "#f4e0d6"
    },
    {
        id: "seeds",
        name: "Seeds",
        short: "Seeds",
        text: "Culinary and oil seeds.",
        tint: "#f6efcf"
    },
    {
        id: "jute",
        name: "Jute Products",
        short: "Jute",
        text: "Bangladesh’s golden fibre, raw and processed.",
        tint: "#ebe3d0"
    },
    {
        id: "other",
        name: "Other Commodities",
        short: "Other",
        text: "Further goods handled for trade buyers.",
        tint: "#e6e7e3"
    }
];
const names = {
    "fresh-produce": [
        "Fresh Potato",
        "Fresh Vegetables",
        "Fresh Fruits",
        "Fresh Coconuts",
        "Fresh Onion",
        "Fresh Garlic",
        "Fresh Ginger"
    ],
    "fish-seafood": [
        "Frozen Fishes"
    ],
    "nuts-commodities": [
        "Betel Nuts",
        "Peanuts",
        "Raw Cashew Nuts",
        "Yellow Maize"
    ],
    "spices-dried": [
        "Dried Red Chilli",
        "Dried Turmeric",
        "Zedoary Roots"
    ],
    seeds: [
        "Coriander Seeds",
        "Sesame Seeds",
        "Black Seeds",
        "Flax Seeds"
    ],
    jute: [
        "Raw Jute",
        "Jute Bags",
        "Jute Yarn"
    ],
    other: [
        "Crushed Cow Bone",
        "Omasum",
        "Food Containers"
    ]
};
const slugify = (s)=>s.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const products = categories.flatMap((c)=>names[c.id].map((name)=>({
            name,
            slug: slugify(name),
            categoryId: c.id
        })));
const productsIn = (categoryId)=>products.filter((p)=>p.categoryId === categoryId);
const categoryOf = (p)=>categories.find((c)=>c.id === p.categoryId);
})];})()

//# sourceMappingURL=_19eiddvx9yz-m._.js.map