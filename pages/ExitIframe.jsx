import { useAppBridge } from "@shopify/app-bridge-react";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

export default function ExitIframe() {
    const app = useAppBridge();
    const { search } = useLocation();
    const [showWarning, setShowWarning] = useState(false);

    app.loading(true);

    useEffect(() => {
        if (!!app && !!search) {
            const params = new URLSearchParams(search);
            const redirectUri = params.get("redirectUri");
            const url = new URL(decodeURIComponent(redirectUri));

            if (
                [location.hostname, "admin.shopify.com"].includes(
                    url.hostname
                ) ||
                url.hostname.endsWith(".myshopify.com")
            ) {
                window.open(url, "_top");
            } else {
                setShowWarning(true);
            }
        }
    }, [app, search, setShowWarning]);

    return showWarning ? (
        <p>
            Apps can only use /exitiframe to reach Shopify or
            the app itself.
        </p>
    ) : null;
}
