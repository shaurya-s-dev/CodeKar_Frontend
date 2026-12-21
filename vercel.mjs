const origin = process.env.CODEKAR_API_ORIGIN;
if (origin) {
    const url = new URL(origin);
    if (url.protocol !== "https:" || url.origin !== origin) {
        throw new Error("CODEKAR_API_ORIGIN must be an HTTPS origin without a trailing slash.");
    }
}

export const config = {
    framework: null,
    buildCommand: "node build-site.mjs",
    outputDirectory: "dist",
    rewrites: origin ? [{source: "/api/:path*", destination: origin + "/api/:path*"}] : [],
    headers: [{
        source: "/(.*)",
        headers: [
            {key:"X-Content-Type-Options",value:"nosniff"},
            {key:"Referrer-Policy",value:"strict-origin-when-cross-origin"},
            {key:"Content-Security-Policy",value:"default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; object-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'"}
        ]
    }]
};
