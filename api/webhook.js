export default async function handler(req, res) {
  // Handle GET - just to test if alive
  if (req.method === "GET") {
    return res.status(200).send("ABA Webhook is alive!");
  }

  // Handle POST - receive ABA payment notification
  if (req.method === "POST") {
    try {
      const data = req.body;
      console.log("ABA Payment received:", data);

      // Forward to Google Apps Script
      const googleScriptUrl = "https://script.google.com/macros/s/AKfycbxOW2cVyxk3OBoNluufd3oZPJJUiU8O2f3wx5ogNnnA/exec";

      const response = await fetch(googleScriptUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tran_id: data.tran_id || "",
          apv:     data.apv     || "",
          status:  data.status  || ""
        })
      });

      console.log("Google Script response:", await response.text());
      return res.status(200).send("OK");

    } catch (err) {
      console.error("Error:", err);
      return res.status(500).send("ERROR");
    }
  }

  return res.status(405).send("Method not allowed");
}