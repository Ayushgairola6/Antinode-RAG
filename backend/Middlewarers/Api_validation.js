import { supabase } from "../model/db.js";

const PLAN_LIMITS = {
  free: 500,
  basic: 1000,
  pro: 2000,
};

export const VerifyApi_key = async (req, res, next) => {
  try {
    // 1. Extract key from header
    const key = req.headers["x-api-key"];
    if (!key || typeof key !== "string") {
      return res.status(402).json({ message: "Invalid API‑key" });
    }

    // 2. Look up key → email + plan
    const { data: keyRow, error: keyError } = await supabase
      .from("api_keys")
      .select("email, Payments ( plan )")
      .eq("api_key", key)
      .single();

    if (keyError || !keyRow) {
      return res.status(404).json({
        message: "Invalid API‑key. Please generate one from the console.",
      });
    }

    const email = keyRow.email;
    const plan = keyRow.Payments?.[0]?.plan || "free";
    const monthlyLimit = PLAN_LIMITS[plan] ?? PLAN_LIMITS.free;

    // 3. Current billing period
    const now = new Date();
    const period = `${now.getMonth() + 1}:${now.getFullYear()}`;

    // 4. Fetch or create usage row for (email, period)
    let { data: usageRow, error: usageFetchError } = await supabase
      .from("usage")
      .select("id, counter")
      .eq("email", email)
      .eq("period", period)
      .maybeSingle();

    if (usageFetchError) throw usageFetchError;

    if (!usageRow) {
      // First request this month: insert with counter = 1
      const { error: insertError } = await supabase
        .from("usage")
        .insert({ email, period, counter: 1 });

      if (insertError) throw insertError;

      req.userEmail = email;
      return next();
    }

    // 5. Check if limit already reached
    if (usageRow.counter >= monthlyLimit) {
      return res.status(429).json({
        message: `Monthly request limit (${monthlyLimit}) reached for the ${plan} plan. Please upgrade or wait for the next period.`,
      });
    }

    // 6. Increment counter
    const { error: updateError } = await supabase
      .from("usage")
      .update({ counter: usageRow.counter + 1 })
      .eq("id", usageRow.id);

    if (updateError) throw updateError;

    // 7. Attach user identity and continue
    req.userEmail = email;
    next();
  } catch (err) {
    console.error("VerifyApi_key error:", err);
    res.status(500).json({ message: "Verification failed" });
  }
};
