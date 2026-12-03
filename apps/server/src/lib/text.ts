/**
 * ตัดข้อความให้ยาวไม่เกิน max โดยไม่ตัดอีโมจิขาดครึ่ง
 *
 * อีโมจิส่วนใหญ่กิน 2 ช่องใน string ของ JS — substring ธรรมดาอาจเหลือครึ่งตัวค้างท้าย
 * ซึ่ง Prisma ไม่รับ (InvalidArg: unexpected end of hex escape) ทำให้ส่ง/รับข้อความพังเป็น 500
 */
export function truncateText(text: string, max: number): string {
  const cut = text.substring(0, max);
  const last = cut.charCodeAt(cut.length - 1);
  return last >= 0xd800 && last <= 0xdbff ? cut.slice(0, -1) : cut;
}
