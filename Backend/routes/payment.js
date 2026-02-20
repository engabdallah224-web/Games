const express = require("express");
const axios = require("axios");
const { v4: uuidv4 } = require("uuid");
const supabase = require("../supabaseClient");

const router = express.Router();
const WAAFI_URL = "https://api.waafipay.net/asm";

// Initiate Payment
router.post("/pay", async (req, res) => {
  // ✅ Debug: show which file is running + env value
  console.log("✅ /pay hit | MOCK_WAAFIPAY =", process.env.MOCK_WAAFIPAY);
  console.log("✅ payment.js loaded from:", __filename);

  try {
    const { amount, phone, description } = req.body;

    const cleanPhone = String(phone || "").trim();
    const numAmount = Number(amount);
    const desc = description || "Biriq Store Payment";

    if (!cleanPhone || !/^\d+$/.test(cleanPhone) || cleanPhone.length < 6) {
      return res.status(400).json({ error: "Invalid phone number" });
    }
    if (!numAmount || numAmount <= 0) {
      return res.status(400).json({ error: "Invalid amount" });
    }

    const referenceId = uuidv4();

    // ✅ Save order in Supabase as PENDING
    const { error: insertErr } = await supabase.from("payments").insert([
      {
        reference_id: referenceId,
        amount: numAmount,
        phone: cleanPhone,
        description: desc,
        status: "PENDING",
      },
    ]);

    if (insertErr) {
      console.error("Supabase insert error:", insertErr);
      return res.status(500).json({ error: "DB insert failed" });
    }

    // ✅ FORCE MOCK MODE (if env is 1)
    if (String(process.env.MOCK_WAAFIPAY).trim() === "1") {
      const paymentUrl = `${process.env.FRONTEND_URL}/success?referenceId=${referenceId}`;

      await supabase
        .from("payments")
        .update({
          status: "SUCCESS",
          waafi_response: { mock: true, responseMsg: "MOCK MODE SUCCESS" },
        })
        .eq("reference_id", referenceId);

      return res.json({
        success: true,
        referenceId,
        paymentUrl,
        waafiResponse: { mock: true, responseMsg: "MOCK MODE SUCCESS" },
      });
    }

    // ✅ LIVE MODE (real WaafiPay) - should not run while MOCK=1
    const payload = {
      schemaVersion: "1.0",
      requestId: referenceId,
      timestamp: new Date().toISOString(),
      channelName: "WEB",
      serviceName: "API_PURCHASE",
      serviceParams: {
        merchantUid: process.env.MERCHANT_UID,
        apiUserId: process.env.API_USER_ID,
        apiKey: process.env.API_KEY,
        paymentMethod: "MWALLET_ACCOUNT",
        payerInfo: { accountNo: cleanPhone },
        transactionInfo: {
          referenceId,
          invoiceId: referenceId,
          amount: numAmount,
          currency: "USD",
          description: desc,
        },
      },
    };

    const response = await axios.post(WAAFI_URL, payload);
    const waafiData = response.data;

    const paymentUrl =
      waafiData?.paymentUrl ||
      waafiData?.redirectUrl ||
      waafiData?.data?.paymentUrl ||
      waafiData?.params?.paymentUrl ||
      null;

    await supabase
      .from("payments")
      .update({ waafi_response: waafiData })
      .eq("reference_id", referenceId);

    return res.json({
      success: true,
      referenceId,
      paymentUrl,
      waafiResponse: waafiData,
    });
  } catch (error) {
    console.error("Payment error:", error.response?.data || error.message);
    return res.status(500).json({
      error: "Payment initiation failed",
      details: error.response?.data || error.message,
    });
  }
});

// Status check
router.get("/status/:referenceId", async (req, res) => {
  const { referenceId } = req.params;

  const { data, error } = await supabase
    .from("payments")
    .select("*")
    .eq("reference_id", referenceId)
    .single();

  if (error) return res.status(404).json({ error: "Not found" });
  return res.json({ success: true, payment: data });
});

router.get("/success", async (req, res) => {
  const { referenceId } = req.query;
  if (referenceId) {
    await supabase
      .from("payments")
      .update({ status: "SUCCESS" })
      .eq("reference_id", referenceId);
  }
  return res.redirect(process.env.SUCCESS_URL);
});

router.get("/failed", async (req, res) => {
  const { referenceId } = req.query;
  if (referenceId) {
    await supabase
      .from("payments")
      .update({ status: "FAILED" })
      .eq("reference_id", referenceId);
  }
  return res.redirect(process.env.FAILED_URL);
});

module.exports = router;