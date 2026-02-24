export function buildWhatsAppUrl(
  number: string,
  productName: string,
  price: number,
  pageUrl: string,
  pincode?: string
): string {
  const cleanNumber = number.replace(/[^0-9]/g, '')
  const formattedPrice = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price)

  const pincodeText = pincode ? ` Can you share delivery estimate for pincode ${pincode}?` : ''
  const text = `Hi, I'm interested in *${productName}* (${formattedPrice}).${pincodeText} Can you confirm availability & delivery? 🔗 ${pageUrl}`

  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`
}

export function formatPhoneForCall(phone: string): string {
  return phone.replace(/\s+/g, '')
}
