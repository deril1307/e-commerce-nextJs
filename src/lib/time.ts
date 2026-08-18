export function timeSince(date: Date | string | number) {
  const d = new Date(date);
  const seconds = Math.floor((new Date().getTime() - d.getTime()) / 1000);

  let interval = seconds / 31536000;
  if (interval > 1) return Math.floor(interval) + " tahun lalu";
  
  interval = seconds / 2592000;
  if (interval > 1) return Math.floor(interval) + " bulan lalu";
  
  interval = seconds / 86400;
  if (interval > 1) return Math.floor(interval) + " hari lalu";
  
  interval = seconds / 3600;
  if (interval > 1) return Math.floor(interval) + " jam lalu";
  
  interval = seconds / 60;
  if (interval > 1) return Math.floor(interval) + " menit lalu";
  
  return "baru saja";
}

export function formatChatTime(date: Date | string | number): string {
  const d = new Date(date);
  if (isNaN(d.getTime())) return "";
  return d.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", hour12: false });
}

export function formatChatSidebarTime(date: Date | string | number): string {
  const d = new Date(date);
  if (isNaN(d.getTime())) return "";
  
  const now = new Date();
  const isToday = d.toDateString() === now.toDateString();
  
  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);
  const isYesterday = d.toDateString() === yesterday.toDateString();
  
  if (isToday) {
    return d.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", hour12: false });
  }
  
  if (isYesterday) {
    return "Kemarin";
  }
  
  const diffDays = Math.floor((now.getTime() - d.getTime()) / (1000 * 60 * 60 * 24));
  if (diffDays < 7) {
    return d.toLocaleDateString("id-ID", { weekday: "short" });
  }
  
  return d.toLocaleDateString("id-ID", { day: "numeric", month: "short" });
}

export function formatChatDateHeader(date: Date | string | number): string {
  const d = new Date(date);
  if (isNaN(d.getTime())) return "";
  
  const now = new Date();
  const isToday = d.toDateString() === now.toDateString();
  
  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);
  const isYesterday = d.toDateString() === yesterday.toDateString();
  
  if (isToday) return "Hari Ini";
  if (isYesterday) return "Kemarin";
  
  return d.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: d.getFullYear() !== now.getFullYear() ? "numeric" : undefined
  });
}

export function isSameDay(d1: Date | string | number, d2: Date | string | number): boolean {
  const date1 = new Date(d1);
  const date2 = new Date(d2);
  return date1.toDateString() === date2.toDateString();
}

