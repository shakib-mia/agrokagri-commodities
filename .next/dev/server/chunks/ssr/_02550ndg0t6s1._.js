(()=>{"use strict";module.exports=["[project]/components/contact/RfqForm.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>RfqForm
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$company$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/company.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$products$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/products.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
const labels = {
    name: "Full name",
    company: "Company name",
    email: "Business email",
    phone: "Phone / WhatsApp",
    destination: "Destination country / port",
    product: "Product of interest",
    quantity: "Estimated quantity",
    message: "Message / packaging requirements"
};
const required = [
    "name",
    "company",
    "email",
    "destination",
    "product",
    "message"
];
function validate(values) {
    const errors = {};
    for (const n of required)if (!values[n].trim()) errors[n] = `Enter ${labels[n].toLowerCase()}.`;
    if (errors.product) errors.product = "Choose a product.";
    if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) errors.email = "Enter an email address like name@company.com.";
    return errors;
}
const empty = {
    name: "",
    company: "",
    email: "",
    phone: "",
    destination: "",
    product: "",
    quantity: "",
    message: ""
};
function RfqForm() {
    const [values, setValues] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(empty);
    const [errors, setErrors] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({});
    const [status, setStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        state: "idle"
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const slug = new URLSearchParams(window.location.search).get("product");
        if (slug && (slug === "other" || __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$products$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["products"].some((p)=>p.slug === slug))) setValues((v)=>({
                ...v,
                product: slug
            }));
    }, []);
    const set = (n, value)=>{
        setValues((v)=>({
                ...v,
                [n]: value
            }));
        setErrors((e)=>({
                ...e,
                [n]: undefined
            }));
        if (status.state !== "sending") setStatus({
            state: "idle"
        });
    };
    async function submit(e) {
        e.preventDefault();
        if (status.state === "sending") return;
        const form = e.currentTarget;
        const found = validate(values);
        setErrors(found);
        const first = Object.keys(labels).find((n)=>found[n]);
        if (first) return form.elements.namedItem(first).focus();
        if (new FormData(form).get("_gotcha")) return;
        const productName = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$products$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["products"].find((p)=>p.slug === values.product)?.name ?? "Other";
        const entries = Object.keys(labels).map((n)=>[
                labels[n],
                n === "product" ? productName : values[n].trim()
            ]);
        if (!endpoint) {
            const body = entries.filter(([, v])=>v).map(([k, v])=>`${k}: ${v}`).join("\n");
            window.location.href = `mailto:${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$company$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["site"].email}?subject=${encodeURIComponent(`Quote request: ${productName}`)}&body=${encodeURIComponent(body)}`;
            return setStatus({
                state: "draft"
            });
        }
        setStatus({
            state: "sending"
        });
        const data = new FormData();
        for (const [k, v] of entries)data.append(k, v);
        data.append("_replyto", values.email.trim());
        try {
            const res = await fetch(endpoint, {
                method: "POST",
                body: data,
                headers: {
                    Accept: "application/json"
                },
                signal: AbortSignal.timeout(20000)
            });
            if (!res.ok) throw new Error(String(res.status));
            setValues(empty);
            setStatus({
                state: "success"
            });
        } catch  {
            setStatus({
                state: "error"
            });
        }
    }
    const props = (n)=>({
            id: n,
            name: n,
            value: values[n],
            className: "control",
            required: required.includes(n),
            "aria-invalid": Boolean(errors[n]),
            "aria-describedby": errors[n] ? `${n}-error` : undefined,
            onChange: (e)=>set(n, e.target.value)
        });
    const field = (n, control, wide = false)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: wide ? "sm:col-span-2" : "",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                    htmlFor: n,
                    className: "text-sm font-semibold",
                    children: [
                        labels[n],
                        !required.includes(n) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "font-normal text-muted",
                            children: " (optional)"
                        }, void 0, false, {
                            fileName: "[project]/components/contact/RfqForm.tsx",
                            lineNumber: 85,
                            columnNumber: 97
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/contact/RfqForm.tsx",
                    lineNumber: 85,
                    columnNumber: 7
                }, this),
                control,
                errors[n] && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    id: `${n}-error`,
                    className: "mt-1 text-sm font-semibold text-[#a12612]",
                    children: errors[n]
                }, void 0, false, {
                    fileName: "[project]/components/contact/RfqForm.tsx",
                    lineNumber: 87,
                    columnNumber: 21
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/contact/RfqForm.tsx",
            lineNumber: 84,
            columnNumber: 5
        }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
        onSubmit: submit,
        noValidate: true,
        className: "grid gap-5 sm:grid-cols-2",
        children: [
            field("name", /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                ...props("name"),
                autoComplete: "name"
            }, void 0, false, {
                fileName: "[project]/components/contact/RfqForm.tsx",
                lineNumber: 93,
                columnNumber: 22
            }, this)),
            field("company", /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                ...props("company"),
                autoComplete: "organization"
            }, void 0, false, {
                fileName: "[project]/components/contact/RfqForm.tsx",
                lineNumber: 94,
                columnNumber: 25
            }, this)),
            field("email", /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                ...props("email"),
                type: "email",
                autoComplete: "email"
            }, void 0, false, {
                fileName: "[project]/components/contact/RfqForm.tsx",
                lineNumber: 95,
                columnNumber: 23
            }, this)),
            field("phone", /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                ...props("phone"),
                type: "tel",
                autoComplete: "tel"
            }, void 0, false, {
                fileName: "[project]/components/contact/RfqForm.tsx",
                lineNumber: 96,
                columnNumber: 23
            }, this)),
            field("destination", /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                ...props("destination")
            }, void 0, false, {
                fileName: "[project]/components/contact/RfqForm.tsx",
                lineNumber: 97,
                columnNumber: 29
            }, this)),
            field("product", /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                ...props("product"),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                        value: "",
                        children: "Choose a product"
                    }, void 0, false, {
                        fileName: "[project]/components/contact/RfqForm.tsx",
                        lineNumber: 100,
                        columnNumber: 11
                    }, this),
                    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$products$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["categories"].map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("optgroup", {
                            label: c.name,
                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$products$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["productsIn"])(c.id).map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                    value: p.slug,
                                    children: p.name
                                }, p.slug, false, {
                                    fileName: "[project]/components/contact/RfqForm.tsx",
                                    lineNumber: 101,
                                    columnNumber: 99
                                }, this))
                        }, c.id, false, {
                            fileName: "[project]/components/contact/RfqForm.tsx",
                            lineNumber: 101,
                            columnNumber: 34
                        }, this)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                        value: "other",
                        children: "Other"
                    }, void 0, false, {
                        fileName: "[project]/components/contact/RfqForm.tsx",
                        lineNumber: 102,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/contact/RfqForm.tsx",
                lineNumber: 99,
                columnNumber: 9
            }, this)),
            field("quantity", /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                ...props("quantity")
            }, void 0, false, {
                fileName: "[project]/components/contact/RfqForm.tsx",
                lineNumber: 105,
                columnNumber: 26
            }, this), true),
            field("message", /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                ...props("message"),
                rows: 6
            }, void 0, false, {
                fileName: "[project]/components/contact/RfqForm.tsx",
                lineNumber: 106,
                columnNumber: 25
            }, this), true),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                type: "text",
                name: "_gotcha",
                tabIndex: -1,
                autoComplete: "off",
                "aria-hidden": true,
                className: "hidden"
            }, void 0, false, {
                fileName: "[project]/components/contact/RfqForm.tsx",
                lineNumber: 107,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "sm:col-span-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "submit",
                        className: "btn btn-primary w-full disabled:opacity-60 sm:w-auto",
                        disabled: status.state === "sending",
                        children: status.state === "sending" ? "Sending…" : endpoint ? "Send enquiry" : "Prepare email enquiry"
                    }, void 0, false, {
                        fileName: "[project]/components/contact/RfqForm.tsx",
                        lineNumber: 109,
                        columnNumber: 9
                    }, this),
                    !endpoint && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-3 text-sm text-muted",
                        children: "This opens a draft in your email app. Nothing is sent until you send it there."
                    }, void 0, false, {
                        fileName: "[project]/components/contact/RfqForm.tsx",
                        lineNumber: 112,
                        columnNumber: 23
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        role: "status",
                        className: "mt-4 font-semibold",
                        children: [
                            status.state === "success" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "Your enquiry has been sent."
                            }, void 0, false, {
                                fileName: "[project]/components/contact/RfqForm.tsx",
                                lineNumber: 114,
                                columnNumber: 42
                            }, this),
                            status.state === "draft" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: [
                                    "We asked your email app to open a draft. It has not been sent yet. If nothing opened, write to ",
                                    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$company$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["site"].email,
                                    "."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/contact/RfqForm.tsx",
                                lineNumber: 115,
                                columnNumber: 40
                            }, this),
                            status.state === "error" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-[#a12612]",
                                children: [
                                    "Your enquiry was not sent. Try again, or email ",
                                    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$company$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["site"].email,
                                    ". Your entries are still here."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/contact/RfqForm.tsx",
                                lineNumber: 116,
                                columnNumber: 40
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/contact/RfqForm.tsx",
                        lineNumber: 113,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("noscript", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: [
                                "The form needs JavaScript. Email ",
                                __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$company$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["site"].email,
                                " instead."
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/contact/RfqForm.tsx",
                            lineNumber: 118,
                            columnNumber: 19
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/contact/RfqForm.tsx",
                        lineNumber: 118,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/contact/RfqForm.tsx",
                lineNumber: 108,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/contact/RfqForm.tsx",
        lineNumber: 92,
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

//# sourceMappingURL=_02550ndg0t6s1._.js.map