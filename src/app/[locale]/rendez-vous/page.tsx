import { notFound, redirect } from "next/navigation";
import { clinic } from "@/config/clinic";
import { isLocale } from "@/lib/site";

export default async function AppointmentPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const message = locale === "fr"
    ? "Bonjour, je souhaite prendre un rendez-vous au Centre de dermatologie Dr Zanouni. Merci de me confirmer les disponibilités."
    : "مرحباً، أرغب في طلب موعد لدى مركز الدكتور الزنوني للأمراض الجلدية. يرجى تأكيد المواعيد المتاحة.";

  redirect(`${clinic.whatsappUrl}?text=${encodeURIComponent(message)}`);
}
