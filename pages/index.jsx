import {
  useState,
  useEffect
} from "react";

export default function Home() {

  const [isCountLoading, setIsCountLoading] = useState(true);
  const [productCount, setProductCount] = useState(null);

  useEffect(() => {

    (async () => {

      const response = await fetch(`/api/products/count`);

      if (!response.ok) {
        shopify.toast.show(`Request failed with status ${response.status}`, { isError: true });
        return;
      }

      const responseData = await response.json();

      setProductCount(responseData.count)

    })()
      .catch(err => {
        shopify.toast.show(`Request failed with status ${response.status}`, { isError: true });
      })
      .finally(() => {
        setIsCountLoading(false);
      });

  }, []);

  return (
    <s-page heading="Shopify App Template" v>
      <s-stack gap="base">
        <s-heading fontSize="large-300">Cake Shopify App Frontend Template</s-heading>
        <s-grid gap="base" gridTemplateColumns="1fr 1fr">
          <s-section heading="Getting started">
            <s-text>Hello World</s-text>
          </s-section>
          <s-section heading="Products Count">
            {
              isCountLoading ? (
                <s-spinner accessibilityLabel="Loading" size="base"></s-spinner>
              ) : (
                <s-text>{productCount}</s-text>
              )
            }
          </s-section>
        </s-grid>
      </s-stack>
    </s-page>
  )
}