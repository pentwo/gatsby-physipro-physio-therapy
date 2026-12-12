import React from "react";
import type { HeadFC, PageProps } from "gatsby";
import { Box, Title, Text, Grid } from "@mantine/core";
import { IconCreditCard } from "@tabler/icons-react";
import { Layout } from "@/components/Layout";
import { Seo } from "@/components/Seo";
import { PageHero, CtaBand } from "@/components/ui";
import { useLanguage } from "@/i18n";

const PaymentPage: React.FC<PageProps> = () => {
  const { t } = useLanguage();

  return (
    <Layout active="payment">
      <PageHero
        eyebrow={t.payment.eyebrow}
        crumb={t.nav.payment}
        title={t.payment.title}
        lede={t.payment.lede}
      />

      <Box component="section" className="s" style={{ paddingTop: 24 }}>
        <Box className="wrap">
          <Grid gutter={24}>
            {t.payment.options.map((o) => (
              <Grid.Col key={o.title} span={{ base: 12, md: 6 }}>
                <Box
                  style={{
                    background: "var(--paper)",
                    border: "1px solid var(--line)",
                    borderRadius: "var(--radius-l)",
                    padding: 32,
                    height: "100%",
                  }}
                >
                  <IconCreditCard size={28} color="var(--violet)" />
                  <Title
                    order={3}
                    style={{
                      fontFamily: "var(--serif)",
                      fontSize: 24,
                      margin: "14px 0 12px",
                    }}
                  >
                    {o.title}
                  </Title>
                  <Text
                    style={{
                      color: "var(--ink-2)",
                      fontSize: 15,
                      lineHeight: 1.6,
                      margin: 0,
                    }}
                  >
                    {o.desc}
                  </Text>
                </Box>
              </Grid.Col>
            ))}
          </Grid>
        </Box>
      </Box>

      <CtaBand />
    </Layout>
  );
};

export default PaymentPage;

export const Head: HeadFC = ({ location }) => (
  <Seo
    title="Payment & Funding Options"
    description="Payment and funding options at PhysiPro Physiotherapy in Duncraig, Perth — private health insurance, Medicare EPC, Workers' Compensation, motor vehicle accident claims, DVA, Support at Home and NDIS."
    pathname={location.pathname}
  />
);
