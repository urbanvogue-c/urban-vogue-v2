import { Resend } from "resend";
import { createServiceClient } from "@/lib/supabase/server";

interface OrderItemForEmail {
  product_name: string;
  size: string | null;
  quantity: number;
  price: number;
}

interface OrderNotificationInput {
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  wilaya: string;
  address: string;
  items: OrderItemForEmail[];
  total: number;
}

function formatDZD(amount: number) {
  return `${new Intl.NumberFormat("ar-DZ", { maximumFractionDigits: 0 }).format(amount)} دج`;
}

export async function sendOrderNotification(input: OrderNotificationInput) {
  if (!process.env.RESEND_API_KEY) {
    console.warn(
      "RESEND_API_KEY is not set — skipping order notification email. " +
        "Set it in your environment to enable this."
    );
    return;
  }

  const supabase = createServiceClient();
  const { data: settings } = await supabase
    .from("settings")
    .select("notification_email, store_name")
    .limit(1)
    .single();

  const notificationEmail = settings?.notification_email;
  if (!notificationEmail) {
    console.warn("No notification_email configured in Settings — skipping email.");
    return;
  }

  const productList = input.items
    .map(
      (item) =>
        `- ${item.product_name}${item.size ? ` (المقاس ${item.size})` : ""} × ${item.quantity} — ${formatDZD(
          item.price * item.quantity
        )}`
    )
    .join("\n");

  const resend = new Resend(process.env.RESEND_API_KEY);

  await resend.emails.send({
    from: "طلبات أوربان فوغ <orders@urbanvogue.store>",
    to: notificationEmail,
    subject: "طلب جديد - أوربان فوغ",
    text: `تم استلام طلب جديد

رقم الطلب: ${input.orderNumber}

الزبون: ${input.customerName}

الهاتف: ${input.customerPhone}

الولاية: ${input.wilaya}

العنوان: ${input.address}

المنتجات المطلوبة:

${productList}

الإجمالي:

${formatDZD(input.total)}`,
  });
}
