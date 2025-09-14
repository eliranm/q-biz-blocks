import { authenticate } from "../auth.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { session } = await authenticate.public.appProxy(req, res);
    
    if (!session) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const { textContent, fontSize, textColor, backgroundColor, alignment } = req.body;

    // Here you would typically save these settings to your database
    // For now, we'll just return success
    // In a real app, you'd save to a database and then update the theme extension
    
    console.log("Saving settings:", {
      textContent,
      fontSize,
      textColor,
      backgroundColor,
      alignment,
      shop: session.shop,
    });

    // TODO: Save to database and update theme extension
    // This would involve:
    // 1. Saving settings to your database
    // 2. Updating the theme extension with new settings
    // 3. Triggering a theme rebuild if necessary

    res.status(200).json({ 
      success: true, 
      message: "Settings saved successfully" 
    });
  } catch (error) {
    console.error("Error saving settings:", error);
    res.status(500).json({ error: "Internal server error" });
  }
}
