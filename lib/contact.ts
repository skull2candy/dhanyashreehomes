export const contact = {
  phone: "+91 85859 42896",
  phoneLink: "tel:+918585942896",
  whatsapp: "+91 93113 73023",
  whatsappNumber: "919311373023",
  email: "Dhanyashreehomespvtltd@gmail.com",
  location: "Chattarpur, New Delhi 110074",
  instagram: "https://www.instagram.com/dhanyashree_homes/",
  youtube: "https://www.youtube.com/@Dhanyashree24",
};

export function whatsappLink(message: string) {
  return "https://wa.me/" + contact.whatsappNumber + "?text=" + encodeURIComponent(message);
}
