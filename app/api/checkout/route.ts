import { NextResponse } from "next/server";

export async function POST(req: Request) {
  console.log("=== PEXIBLOCK PAYMENT INTEGRATION ===");
  console.log("Request received at:", new Date().toISOString());
  
  try {
    console.log("Step 1: Parsing request body...");
    const body = await req.json();
    console.log("Received checkout request:", JSON.stringify(body, null, 2));

    const PUBLIC_KEY = process.env.PEXIBLOCK_PUBLIC_KEY || "pk_8ca4a535072744a5b0c722c8";
    const SECRET_KEY = process.env.PEXIBLOCK_SECRET_KEY || "sk_92c8a812d42140a48eb89116b822677c";

    console.log("Step 2: Creating PexiBlock payload with exact structure...");
    
    // Use exact payload structure as specified
    const payload = {
      total_amount: (body.total || body.total_amount || 5.00).toFixed(2),
      currency_code: "USD",
      payment_method: "card",
      external_reference: body.external_reference || `TEST-${Date.now()}`,
      customer_details: {
        email: body.customer_details?.email || body.customerDetails?.email || "customer@pexishop.com",
        first_name: body.customer_details?.first_name || body.customerDetails?.firstName || "Customer",
        last_name: body.customer_details?.last_name || body.customerDetails?.lastName || "User",
        phone: body.customer_details?.phone || body.customerDetails?.phone || "+1234567890",
        address: body.customer_details?.address || "",
        city: body.customer_details?.city || "",
        state: body.customer_details?.state || "",
        postal_code: body.customer_details?.postal_code || "",
        country: body.customer_details?.country || "US"
      },
      metadata: {
        test: true,
        txd: "PEXISHOP_CHECKOUT",
        items: body.items || body.cart || [],
        order_id: `pexishop_${Date.now()}`,
        shop_name: "PexiShop",
        customer_info: {
          full_address: `${body.customer_details?.address || ""}, ${body.customer_details?.city || ""}, ${body.customer_details?.state || ""} ${body.customer_details?.postal_code || ""}`,
          country: body.customer_details?.country || "US"
        },
        timestamp: new Date().toISOString()
      }
    };

    console.log("Step 3: Sending request to PexiBlock API...");
    console.log("Payload:", JSON.stringify(payload, null, 2));
    
    const requestHeaders = {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${SECRET_KEY}`,
      "X-API-Key": PUBLIC_KEY,
      "Accept": "application/json",
    };
    
    console.log("Request headers:", requestHeaders);
    
    const response = await fetch("https://api.pexiblock.com/api/payment/create/", {
      method: "POST",
      headers: requestHeaders,
      body: JSON.stringify(payload),
    });

    console.log("API Response Status:", response.status);
    console.log("API Response Headers:", Object.fromEntries(response.headers.entries()));

    const data = await response.json();
    console.log("PexiBlock API response:", JSON.stringify(data, null, 2));

    // Check if the API call was successful
    if (!response.ok) {
      console.error("PexiBlock API error:", response.status, data);
      return NextResponse.json(
        { 
          success: false, 
          message: "Payment service error",
          details: data,
          status: response.status
        },
        { status: response.status }
      );
    }

    // Return success response with payment data
    console.log("Step 4: Returning successful response...");
    return NextResponse.json({
      success: true,
      message: "Payment transaction created successfully",
      data: data,
      payment_url: data.payment_url || data.redirect_url || data.checkout_url,
      transaction_id: data.transaction_id || data.id || data.reference,
      amount: payload.total_amount,
      currency: payload.currency_code
    });
  } catch (error) {
    console.error("=== CHECKOUT ERROR ===");
    console.error("Error details:", error);
    console.error("Error stack:", error instanceof Error ? error.stack : "No stack trace");
    
    return NextResponse.json(
      { 
        success: false, 
        message: "An error occurred while creating the transaction",
        error: error instanceof Error ? error.message : "Unknown error",
        timestamp: new Date().toISOString()
      },
      { status: 500 }
    );
  }
}
