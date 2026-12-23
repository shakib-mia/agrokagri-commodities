module.exports=[(()=>{"use strict";return["[project]/app/opengraph-image--metadata.js [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$opengraph$2d$image$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/opengraph-image.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$lib$2f$metadata$2f$get$2d$metadata$2d$route$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/lib/metadata/get-metadata-route.js [app-rsc] (ecmascript)");
;
;
const imageModule = {
    alt: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$opengraph$2d$image$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["alt"],
    contentType: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$opengraph$2d$image$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["contentType"],
    size: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$opengraph$2d$image$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["size"]
};
async function __TURBOPACK__default__export__(props) {
    const { __metadata_id__: _, ...params } = await props.params;
    const imageUrl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$lib$2f$metadata$2f$get$2d$metadata$2d$route$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fillMetadataSegment"])("/", params, "opengraph-image", false);
    function getImageMetadata(imageMetadata, idParam) {
        const data = {
            alt: imageMetadata.alt,
            type: imageMetadata.contentType || 'image/png',
            url: imageUrl + (idParam ? '/' + idParam : '') + '?' + "045d2b429dd12aa7"
        };
        const { size } = imageMetadata;
        if (size) {
            data.width = size.width;
            data.height = size.height;
        }
        return data;
    }
    return [
        getImageMetadata(imageModule, '')
    ];
}
}),"[project]/app/opengraph-image.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "alt",
    ()=>alt,
    "contentType",
    ()=>contentType,
    "default",
    ()=>Image,
    "size",
    ()=>size
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$og$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/og.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:fs/promises [external] (node:fs/promises, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:path [external] (node:path, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$company$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/company.ts [app-rsc] (ecmascript)");
;
;
;
;
;
const alt = "AgroKagri Commodities";
const size = {
    width: 1200,
    height: 630
};
const contentType = "image/png";
async function Image() {
    const logo = `data:image/svg+xml;base64,${(await (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__["readFile"])(__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(process.cwd(), "public/logo.svg"))).toString("base64")}`;
    return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$og$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ImageResponse"](/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: 90,
            background: "#ffffff",
            color: "#1c211b",
            borderBottom: "24px solid #FBB925"
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                src: logo,
                width: 220,
                height: 148,
                alt: ""
            }, void 0, false, {
                fileName: "[project]/app/opengraph-image.tsx",
                lineNumber: 15,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    fontSize: 68,
                    marginTop: 50
                },
                children: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$company$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["site"].name
            }, void 0, false, {
                fileName: "[project]/app/opengraph-image.tsx",
                lineNumber: 16,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    fontSize: 36,
                    marginTop: 18
                },
                children: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$company$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["site"].tagline
            }, void 0, false, {
                fileName: "[project]/app/opengraph-image.tsx",
                lineNumber: 17,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/opengraph-image.tsx",
        lineNumber: 13,
        columnNumber: 5
    }, this), size);
}
}),"[project]/lib/company.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ceo",
    ()=>ceo,
    "commitments",
    ()=>commitments,
    "nav",
    ()=>nav,
    "recognition",
    ()=>recognition,
    "site",
    ()=>site
]);
const site = {
    name: "AgroKagri Commodities",
    url: "https://www.agrokagri.com",
    tagline: "We Care Farmer to Forum!",
    registered: "1567, O.R. Nizam Road R/A, Chittagong, Bangladesh",
    office: "2/A, Sanmar RL Parkview, 25/35 Zakir Hossain Road, South Khulshi, Chittagong 4000, Bangladesh",
    email: "info@agrokagri.com",
    phones: [
        {
            label: "+88 031 2853561",
            href: "tel:+880312853561"
        },
        {
            label: "+88 031 2853562",
            href: "tel:+880312853562"
        },
        {
            label: "01816437362 (mobile)",
            href: "tel:+8801816437362"
        }
    ],
    facebook: "https://www.facebook.com/agrokagri"
};
const nav = [
    {
        label: "About us",
        href: "/about"
    },
    {
        label: "Products",
        href: "/products"
    },
    {
        label: "Markets",
        href: "/markets"
    },
    {
        label: "Quality assurance",
        href: "/quality-assurance"
    },
    {
        label: "Contact",
        href: "/contact"
    }
];
const commitments = [
    {
        title: "Consistent Purity",
        text: "Careful sourcing and handling are intended to protect the identity and cleanliness of every commodity."
    },
    {
        title: "Quality-Led Sourcing",
        text: "Supplier selection is guided by the grade, specification and end use agreed with each buyer."
    },
    {
        title: "Controlled Handling",
        text: "Clean, organised handling supports hygiene and reduces avoidable damage from dispatch to delivery."
    },
    {
        title: "Fit-for-Destination Packing",
        text: "Packing is planned around the commodity, volume and transport route required for your shipment."
    },
    {
        title: "Commercially Balanced Offers",
        text: "Our quotations are designed to match quantity, specification and delivery needs, not a one-size-fits-all price."
    },
    {
        title: "Reliable Shipment Planning",
        text: "Agreed timelines and buyer communication are central to each trade requirement."
    }
];
const ceo = {
    name: "Abdul Hamid",
    role: "Chief Executive Officer",
    quote: "Backed by world's most advanced management information system, we are fully capable to meet the specific requirements of the buyers."
};
const recognition = "HSBC Export Excellence Awards, HSBC Commercial Banking";
})]})(),"[externals]/node:fs/promises [external] (node:fs/promises, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:fs/promises", () => require("node:fs/promises"));

module.exports = mod;
}),"[externals]/node:path [external] (node:path, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:path", () => require("node:path"));

module.exports = mod;
}),"[project]/app/opengraph-image--metadata.js [app-rsc] (ecmascript, Next.js Server Component)",(function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/app/opengraph-image--metadata.js [app-rsc] (ecmascript)"));
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__0fmneuj7i1ll2._.js.map