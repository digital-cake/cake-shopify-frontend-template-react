import {
  Card,
  Page,
  Layout,
  Text,
  BlockStack,
  Spinner,
  Link,
  InlineStack,
} from "@shopify/polaris";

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
    <Page narrowWidth>
      <Layout>
        <Layout.Section>
          <BlockStack gap="300">
            <Text variant="headingMd">Cake Shopify App Template</Text>
            <Card>
              <BlockStack gap="200">
                <Text variant="bodyMd">
                  You're ready to start building your Shopify App!
                </Text>
                <Text variant="bodyMd">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Vestibulum pulvinar lacinia egestas. Quisque sagittis condimentum nibh eget dictum.
                  Pellentesque nec dui odio. Mauris aliquam arcu ut turpis fringilla vehicula.
                  Nam a eros sit amet ex pretium ultrices consectetur non ipsum.
                </Text>
              </BlockStack>
            </Card>
          </BlockStack>
        </Layout.Section>
        <Layout.Section>
          <Card>
            <InlineStack gap="300">
              <Text variant="headingMd">Products Count:</Text>
              {
                isCountLoading ? (
                  <Spinner size="small" />
                ) : (
                  <Text variant="bodyMd">{productCount}</Text>
                )
              }

            </InlineStack>
          </Card>
        </Layout.Section>
        <Layout.Section>
          <BlockStack inlineAlign="center" gap="400">
            <Text variant="bodyMd">
              Need help? Contact us at <Link url="mailto:dev@cake.agency">dev@cake.agency</Link>
            </Text>
            <Link url="https://www.cake.agency/" target="_blank">
              <img src="https://uploads-ssl.webflow.com/626153d62a08cb002a8ce41c/6398acd961aa3e264a4c30c0_Cake%20Full%20Logo%20Black-p-500.png" style={{ maxWidth: 80 }} />
            </Link>
          </BlockStack>
        </Layout.Section>
      </Layout>
    </Page>
  )
}