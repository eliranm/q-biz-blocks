import React, { useState, useEffect } from "react";
import {
  Page,
  Layout,
  Card,
  Text,
  Button,
  TextField,
  Select,
  ColorPicker,
  RangeSlider,
  Stack,
  Banner,
  Spinner,
  Toast,
  Frame,
} from "@shopify/polaris";
import { useAppQuery, useAuthenticatedFetch } from "@shopify/app-bridge-react";

export function App() {
  const [textContent, setTextContent] = useState("Hello World!");
  const [fontSize, setFontSize] = useState(16);
  const [textColor, setTextColor] = useState("#000000");
  const [backgroundColor, setBackgroundColor] = useState("#ffffff");
  const [alignment, setAlignment] = useState("left");
  const [isLoading, setIsLoading] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [showToast, setShowToast] = useState(false);

  const fetch = useAuthenticatedFetch();

  const alignmentOptions = [
    { label: "Left", value: "left" },
    { label: "Center", value: "center" },
    { label: "Right", value: "right" },
  ];

  const handleSave = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/settings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          textContent,
          fontSize,
          textColor,
          backgroundColor,
          alignment,
        }),
      });

      if (response.ok) {
        setToastMessage("Settings saved successfully!");
        setShowToast(true);
      } else {
        setToastMessage("Error saving settings");
        setShowToast(true);
      }
    } catch (error) {
      setToastMessage("Error saving settings");
      setShowToast(true);
    } finally {
      setIsLoading(false);
    }
  };

  const toastMarkup = showToast ? (
    <Toast
      content={toastMessage}
      onDismiss={() => setShowToast(false)}
    />
  ) : null;

  return (
    <Frame>
      <Page
        title="Q-Biz Blocks"
        subtitle="Add customizable text blocks to your theme"
        primaryAction={{
          content: "Save Settings",
          onAction: handleSave,
          loading: isLoading,
        }}
      >
        <Layout>
          <Layout.Section>
            <Card title="Text Block Settings" sectioned>
              <Stack vertical spacing="loose">
                <TextField
                  label="Text Content"
                  value={textContent}
                  onChange={setTextContent}
                  placeholder="Enter your text here..."
                  multiline={3}
                />

                <RangeSlider
                  label={`Font Size: ${fontSize}px`}
                  value={fontSize}
                  onChange={setFontSize}
                  min={12}
                  max={48}
                  step={1}
                />

                <Select
                  label="Text Alignment"
                  options={alignmentOptions}
                  value={alignment}
                  onChange={setAlignment}
                />

                <div>
                  <Text variant="headingMd" as="h3">
                    Text Color
                  </Text>
                  <ColorPicker
                    color={textColor}
                    onChange={setTextColor}
                  />
                </div>

                <div>
                  <Text variant="headingMd" as="h3">
                    Background Color
                  </Text>
                  <ColorPicker
                    color={backgroundColor}
                    onChange={setBackgroundColor}
                  />
                </div>
              </Stack>
            </Card>
          </Layout.Section>

          <Layout.Section>
            <Card title="Preview" sectioned>
              <div
                style={{
                  padding: "20px",
                  backgroundColor: backgroundColor,
                  textAlign: alignment,
                  fontSize: `${fontSize}px`,
                  color: textColor,
                  border: "1px solid #e1e3e5",
                  borderRadius: "4px",
                  minHeight: "100px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: alignment === "center" ? "center" : alignment === "right" ? "flex-end" : "flex-start",
                }}
              >
                {textContent}
              </div>
            </Card>
          </Layout.Section>

          <Layout.Section>
            <Banner title="Installation Instructions" status="info">
              <p>
                After saving your settings, install the theme extension in your theme editor:
              </p>
              <ol>
                <li>Go to your theme editor</li>
                <li>Add a new block</li>
                <li>Look for "Q-Biz Text Block" in the available blocks</li>
                <li>Add it to your desired section</li>
              </ol>
            </Banner>
          </Layout.Section>
        </Layout>
      </Page>
      {toastMarkup}
    </Frame>
  );
}
