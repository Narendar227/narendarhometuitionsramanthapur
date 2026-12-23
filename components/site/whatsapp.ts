export function openWhatsAppChat(url: string) {
  const chat = window.open(url, '_blank')
  if (chat) {
    chat.opener = null
  } else {
    window.location.href = url
  }
}
