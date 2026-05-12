import { supabase } from "../model/db.js";
import crypto from "node:crypto";

export const AssignApiKey = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    // 1. Check if an API key already exists for this email
    const { data: existingKey, error: fetchKeyError } = await supabase
      .from("api_keys")
      .select("api_key")
      .eq("email", email)
      .maybeSingle();

    if (fetchKeyError) throw fetchKeyError;
    if (existingKey) {
      return res.status(200).json({
        message: "Existing API key found",
        apiKey: existingKey.api_key,
      });
    }

    // 2. Ensure the user exists in the `users` table
    const { error: userUpsertError } = await supabase
      .from("users")
      .upsert({ email }); // `email` must be the primary key or have a unique constraint

    if (userUpsertError) {
      console.error("Failed to upsert user:", userUpsertError);
      throw userUpsertError;
    }

    // 3. Ensure the user has a `Payments` record (free plan)
    //    Only insert if it doesn’t exist; ignore race duplicates
    const { data: paymentRow, error: paymentFetchError } = await supabase
      .from("Payments")
      .select("id")
      .eq("email", email)
      .maybeSingle();

    if (paymentFetchError) throw paymentFetchError;

    if (!paymentRow) {
      const { error: paymentInsertError } = await supabase
        .from("Payments")
        .insert({ email, plan: "free" });

      if (paymentInsertError && paymentInsertError.code !== "23505") {
        throw paymentInsertError;
      }
    }

    // 4. Generate and store the new API key
    const newApiKey = crypto.randomBytes(32).toString("hex");

    const { error: keyInsertError } = await supabase
      .from("api_keys")
      .insert({ email, api_key: newApiKey });

    if (keyInsertError) {
      // If another request raced and already inserted a key, fetch it
      if (keyInsertError.code === "23505") {
        const { data: racedKey, error: racedFetchError } = await supabase
          .from("api_keys")
          .select("api_key")
          .eq("email", email)
          .maybeSingle();

        if (racedFetchError) throw racedFetchError;
        return res.status(200).json({
          message: "API key already created",
          apiKey: racedKey?.api_key,
        });
      }
      throw keyInsertError;
    }

    // 5. Success
    return res.status(201).json({
      message: "API key generated successfully",
      apiKey: newApiKey,
    });
  } catch (err) {
    console.error("AssignApiKey error:", err);
    return res.status(500).json({ message: "Failed to generate API key" });
  }
};
